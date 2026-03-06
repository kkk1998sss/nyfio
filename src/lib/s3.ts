import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || "";

/** Slugify category for use in S3 path (folder). No folder "creation" needed in S3 – the key prefix acts as the folder. */
function getCategoryFolder(category: string | null | undefined): string {
  if (!category || typeof category !== "string") return "uncategorized";
  const slug = category
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "");
  return slug || "uncategorized";
}

export async function uploadToS3(
  file: Buffer,
  fileName: string,
  contentType: string,
  category?: string | null
): Promise<string> {
  if (!BUCKET_NAME) {
    throw new Error("AWS_S3_BUCKET_NAME is not configured");
  }

  const folder = getCategoryFolder(category);
  const safeName = fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
  const key = `products/${folder}/${Date.now()}-${safeName}`;

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: file,
    ContentType: contentType,
    ACL: "public-read", // Make images publicly accessible
  });

  await s3Client.send(command);

  // Return the public URL
  const region = process.env.AWS_REGION || "us-east-1";
  return `https://${BUCKET_NAME}.s3.${region}.amazonaws.com/${key}`;
}

export async function deleteFromS3(url: string): Promise<void> {
  if (!BUCKET_NAME || !url) return;

  try {
    // Extract key from URL: https://bucket.s3.region.amazonaws.com/key
    const urlObj = new URL(url);
    const key = urlObj.pathname.substring(1); // Remove leading /

    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    await s3Client.send(command);
  } catch (error) {
    console.error("Failed to delete from S3:", error);
    // Don't throw - deletion failure shouldn't break the app
  }
}
