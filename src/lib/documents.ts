import { z } from "zod";
import { cloudinaryConfig, cloudinarySignature } from "./cloudinary";

export const documentSchema = z.object({
  token: z.string(),
  filename: z.string().min(1).max(180),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "application/pdf"]),
  size: z.number().int().positive().max(10 * 1024 * 1024),
});

export function cloudRequest(action: string, params: Record<string, string>) {
  const { cloudName, apiKey, apiSecret } = cloudinaryConfig();
  const fields = { ...params, timestamp: String(Math.floor(Date.now() / 1000)) };
  return {
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/raw/${action}`,
    fields: { ...fields, api_key: apiKey, signature: cloudinarySignature(fields, apiSecret) },
  };
}

export async function fetchDocument(key: string, signal?: AbortSignal) {
  const { uploadUrl, fields } = cloudRequest("download", {
    public_id: key, type: "authenticated", attachment: "true",
    expires_at: String(Math.floor(Date.now() / 1000) + 60),
  });
  return fetch(uploadUrl + "?" + new URLSearchParams(fields), { cache: "no-store", signal });
}

// Check metadata without opening or cancelling a download stream in Next.js.
export async function verifyCloudDocument(key: string, size: number) {
  const { cloudName, apiKey, apiSecret } = cloudinaryConfig();
  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/resources/raw/authenticated/${encodeURIComponent(key)}`,
    {
      headers: { Authorization: `Basic ${auth}` },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    },
  );
  if (!response.ok) {
    console.error("Cloudinary metadata lookup failed", response.status);
    throw new Error("File lookup failed");
  }
  const file = await response.json();
  if (file.public_id !== key || file.type !== "authenticated" || file.bytes !== size) {
    throw new Error("File verification failed");
  }
}
