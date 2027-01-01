import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { privateDocument } from "@/lib/db";
import { fetchDocument } from "@/lib/documents";
import { r2Bucket, r2Client } from "@/lib/r2";

export async function GET(request: Request) {
  if (!await getAdminSession()) return new Response("Unauthorized", { status: 401 });
  const id = z.string().uuid().safeParse(new URL(request.url).searchParams.get("id"));
  if (!id.success) return new Response("Invalid ID", { status: 400 });
  const file = await privateDocument(id.data);
  if (!file) return new Response("Document not found", { status: 404 });
  const key = file.object_key;
  const result = key.startsWith("cloudinary:")
    ? await fetchDocument(key.slice("cloudinary:".length))
    : await fetch(await getSignedUrl(r2Client(), new GetObjectCommand({ Bucket: r2Bucket(), Key: key }), { expiresIn: 60 }));
  if (!result.ok) return new Response("Document unavailable", { status: 502 });
  return new Response(result.body, { headers: {
    "Content-Disposition": `attachment; filename="${file.original_name.replace(/[^a-zA-Z0-9._-]/g, "-")}"`,
    "Content-Type": "application/octet-stream",
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  } });
}
