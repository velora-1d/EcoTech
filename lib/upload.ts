import { PutObjectCommand } from "@aws-sdk/client-s3";
import { isS3Configured, s3 } from "./s3";

export type ValidatedImage = {
  buffer: Buffer;
  contentType: "image/jpeg" | "image/png" | "image/webp";
  extension: "jpg" | "png" | "webp";
};

const DATA_URL_PREFIX_RE = /^data:image\/(jpeg|jpg|png|webp);base64,/i;

function detectImageType(buffer: Buffer): { contentType: ValidatedImage["contentType"]; extension: ValidatedImage["extension"] } | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { contentType: "image/jpeg", extension: "jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { contentType: "image/png", extension: "png" };
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { contentType: "image/webp", extension: "webp" };
  }

  return null;
}

export function validateAndDecodeBase64Image(rawInput: string, maxBytes: number): ValidatedImage {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error("Data gambar kosong.");
  }

  if (trimmed.startsWith("data:") && !DATA_URL_PREFIX_RE.test(trimmed)) {
    throw new Error("Format gambar tidak didukung. Gunakan JPEG, PNG, atau WebP.");
  }

  const cleanBase64 = trimmed.replace(DATA_URL_PREFIX_RE, "");
  if (!/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
    throw new Error("Encoding gambar base64 tidak valid.");
  }

  const buffer = Buffer.from(cleanBase64, "base64");
  if (buffer.length === 0) {
    throw new Error("Data gambar tidak valid.");
  }
  if (buffer.length > maxBytes) {
    throw new Error(`Ukuran gambar melebihi batas ${(maxBytes / (1024 * 1024)).toFixed(0)} MB.`);
  }

  const detected = detectImageType(buffer);
  if (!detected) {
    throw new Error("File bukan gambar JPEG, PNG, atau WebP yang valid.");
  }

  return {
    buffer,
    contentType: detected.contentType,
    extension: detected.extension
  };
}

export async function uploadFileToS3(
  base64Data: string,
  fileName: string,
  maxBytes = 2 * 1024 * 1024
): Promise<string> {
  if (!isS3Configured()) {
    throw new Error("Penyimpanan objek (R2/S3) belum dikonfigurasi di server.");
  }

  const bucketName = process.env.R2_BUCKET_NAME!;
  const safeKey = fileName.replace(/^\/+/, "").replace(/\.\./g, "");
  if (!safeKey) {
    throw new Error("Nama berkas unggahan tidak valid.");
  }

  const { buffer, contentType } = validateAndDecodeBase64Image(base64Data, maxBytes);

  await s3.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: safeKey,
      Body: buffer,
      ContentType: contentType
    })
  );

  const publicUrl = (process.env.R2_PUBLIC_URL || `https://${bucketName}.r2.cloudflarestorage.com`).replace(/\/+$/, "");
  return `${publicUrl}/${safeKey}`;
}
