import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextResponse } from "next/server";
import { cloudRequest, documentSchema } from "@/lib/documents";
import { verifyUploadToken } from "@/lib/auth";
import { r2Bucket, r2Client } from "@/lib/r2";

export async function POST(request: Request) {
  try {
    const parsed = documentSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Unsupported file. Use PDF, JPG, PNG or WebP up to 10 MB." },
        { status: 400 }
      );
    }
    const session = await verifyUploadToken(parsed.data.token);
    if (!session) {
      return NextResponse.json({ error: "Upload session expired" }, { status: 401 });
    }
    if (!process.env.S3_ENDPOINT) {
      const extension = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "application/pdf": "pdf" }[parsed.data.contentType];
      const key = `lead-documents/${session.leadId}/${crypto.randomUUID()}.${extension}`;
      return NextResponse.json({
        key,
        ...cloudRequest("upload", { public_id: key, type: "authenticated", overwrite: "false" }),
      });
    }
    const safe = parsed.data.filename.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
    const key = `lead-documents/${session.leadId}/${crypto.randomUUID()}-${safe}`;
    const command = new PutObjectCommand({
      Bucket: r2Bucket("private"),
      Key: key,
      ContentType: parsed.data.contentType,
      ContentLength: parsed.data.size,
    });
    const uploadUrl = await getSignedUrl(r2Client(), command, { expiresIn: 300 });
    return NextResponse.json({ uploadUrl, key, expiresIn: 300 });
  } catch (error) {
    console.error("Upload signing failed", error);
    return NextResponse.json(
      { error: "Direct file upload storage is currently unavailable. Please send your document via WhatsApp or email." },
      { status: 503 }
    );
  }
}
