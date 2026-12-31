import { createUploadTargets } from "@/lib/actions/photos";

const MAX_EDGE = 2000;

/** Redraws a photo smaller, as JPEG. This also drops hidden details such as where it was taken. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not prepare the photo"))),
      "image/jpeg",
      0.85,
    );
  });
}

/** Uploads photos to private storage and returns their paths. Throws if any of them fails. */
export async function uploadPhotos(files: File[]): Promise<string[]> {
  if (files.length === 0) return [];
  const blobs = await Promise.all(files.map(shrink));
  const targets = await createUploadTargets(files.length);
  if (!targets) throw new Error("Could not prepare the upload");

  return Promise.all(
    targets.map(async ({ path, signedUrl }, index) => {
      const response = await fetch(signedUrl, {
        method: "PUT",
        headers: { "content-type": "image/jpeg" },
        body: blobs[index],
      });
      if (!response.ok) throw new Error(`Upload failed with status ${response.status}`);
      return path;
    }),
  );
}
