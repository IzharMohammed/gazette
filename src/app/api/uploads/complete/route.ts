import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyUploadToken } from "@/lib/auth";
import { createMedia } from "@/lib/db";
import { documentSchema, verifyCloudDocument } from "@/lib/documents";
import { notifyAfterUpload } from "@/lib/upload-notification";
import { r2Bucket, r2Client } from "@/lib/r2";

const schema = documentSchema.extend({ key: z.string().max(300) });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (body?.failed === true && typeof body.token === "string") {
    const session = await verifyUploadToken(body.token);
    if (!session?.notifyAfterUpload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await notifyAfterUpload(session.leadId as string);
    return NextResponse.json({ ok: true });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid upload" }, { status: 400 });
  const { token, key, size, filename, contentType } = parsed.data;
  const session = await verifyUploadToken(token);
  const prefix = `lead-documents/${session?.leadId}/`;
  if (!session || !key.startsWith(prefix) || !/^[\w.-]+$/.test(key.slice(prefix.length))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const cloud = !process.env.S3_ENDPOINT;
    if (cloud) {
      await verifyCloudDocument(key, size);
    } else {
      const file = await r2Client().send(new HeadObjectCommand({ Bucket: r2Bucket(), Key: key }));
      if (file.ContentLength !== size || file.ContentType !== contentType) throw new Error("File verification failed");
    }
    const media = await createMedia({
      object_key: cloud ? "cloudinary:" + key : key, original_name: filename, content_type: contentType,
      visibility: "private", lead_id: session.leadId as string, size_bytes: size,
    });
    if (session.notifyAfterUpload) await notifyAfterUpload(session.leadId as string, media);
    return NextResponse.json({ ok: true, id: media.id });
  } catch (error) {
    console.error("Attachment registration failed", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Attachment could not be verified or saved" }, { status: 502 });
  }
}
