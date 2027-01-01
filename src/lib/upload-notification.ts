import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getLeadForNotification, type MediaItem } from "@/lib/db";
import { fetchDocument } from "@/lib/documents";
import { sendLeadNotification, type LeadAttachment } from "@/lib/email";
import { r2Bucket, r2Client } from "@/lib/r2";

async function readAttachment(file: MediaItem): Promise<LeadAttachment> {
  const signal = AbortSignal.timeout(15000);
  const key = file.object_key;
  let content: Buffer;
  if (key.startsWith("cloudinary:")) {
    const response = await fetchDocument(key.slice("cloudinary:".length), signal);
    if (!response.ok) throw new Error("Private download failed");
    content = Buffer.from(await response.arrayBuffer());
  } else {
    const result = await r2Client().send(new GetObjectCommand({ Bucket: r2Bucket(), Key: key }), { abortSignal: signal });
    if (!result.Body) throw new Error("Missing file");
    content = Buffer.from(await result.Body.transformToByteArray());
  }
  if (content.length !== Number(file.size_bytes)) throw new Error("Incomplete download");

  // Do not forward arbitrary file extensions supplied by a browser.
  const starts = (hex: string) => content.subarray(0, hex.length / 2).equals(Buffer.from(hex, "hex"));
  const formats: Record<string, string | false> = {
    "image/png": starts("89504e470d0a1a0a") && "png",
    "image/jpeg": starts("ffd8ff") && "jpg",
    "image/webp": starts("52494646") && content.toString("ascii", 8, 12) === "WEBP" && "webp",
    "application/pdf": starts("255044462d") && "pdf",
  };
  const extension = formats[file.content_type];
  if (!extension) throw new Error("Unexpected file type");
  const name = file.original_name.replace(/\.[^.]*$/, "").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 100);
  return { filename: `${name || "document"}.${extension}`, content, contentType: file.content_type };
}

export async function notifyAfterUpload(leadId: string, file?: MediaItem) {
  try {
    const lead = await getLeadForNotification(leadId);
    if (!lead) return;
    if (file && file.lead_id === leadId && file.visibility === "private") {
      try {
        const attachment = await readAttachment(file);
        await sendLeadNotification(lead, attachment);
        return;
      } catch {
        console.warn("Attachment unavailable for email", leadId);
      }
    }
    await sendLeadNotification(lead, undefined, file
      ? "Download the document from the admin dashboard."
      : "Upload failed. Please request the document from the customer.");
  } catch {
    // A provider failure must not turn a saved upload into a failed submission.
    console.error("Lead notification failed", leadId);
  }
}
