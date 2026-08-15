const rasterExtension = /\.(?:avif|gif|jpe?g|png|webp)(?:[?#].*)?$/i;
const pdfExtension = /\.pdf(?:[?#].*)?$/i;

export function isSafePublicAssetUrl(value: string) {
  return (value.startsWith("/") && !value.startsWith("//")) || /^https:\/\/[^\s]+$/i.test(value);
}

export function isLocalPublicAsset(value: string) {
  return value.startsWith("/") && !value.startsWith("//");
}

export function isRasterAsset(value: string, mimeType?: string) {
  return Boolean(mimeType?.startsWith("image/")) || rasterExtension.test(value);
}

export function isPdfAsset(value: string, mimeType?: string) {
  return mimeType === "application/pdf" || pdfExtension.test(value);
}

export function assetKindLabel(value: string, mimeType?: string) {
  if (isPdfAsset(value, mimeType)) return "PDF document";
  if (isRasterAsset(value, mimeType)) return "Image";
  return "Document";
}
