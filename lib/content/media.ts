/** First-party and approved product imagery under /public/images/images. */
export const media = {
  injectionRoom: "/images/images/Injection-room-production.webp",
  jarDispatch: "/images/images/jar-dispatch.webp",
  jarInHome: "/images/images/jar-in-home.webp",
  jarInOffice: "/images/images/Jar-in-office.webp",
  jarWashingLine: "/images/images/jar-washing-line.webp",
  jarFillingCapping: "/images/images/jar-water-filling-capping.webp",
  jarPouring: "/images/images/jar-water-pouring.webp",
  jarsInWarehouse: "/images/images/Jars-in-warehouse.webp",
  finishedGoodsStore: "/images/images/jaw-in-fg-store.webp",
  nova10L: "/images/images/Nova-10L-jar.webp",
  nova15L: "/images/images/Nova-15L-jar.webp",
  nova20L: "/images/images/Nova-20L-jar.webp",
  novaJars: "/images/images/nova-jars.webp",
  novaQcTest: "/images/images/nova-qc-test.webp",
  pureWaterSplash: "/images/images/pure-water-splash.webp",
  waterMountain: "/images/images/water-mountian.webp",
  /** Kept for agro until dedicated Melex photography is supplied. */
  agroProcessing: "/images/homepage/agro-processing.webp",
  packaging: "/images/homepage/packaging.webp",
  realEstate: "/images/homepage/real-esate.webp",
  transportation: "/images/homepage/transportion.webp",
  recycling: "/images/homepage/plastic-recycling.webp",
} as const;

export function isProductDisplayImage(src: string) {
  return /\/images\/images\/(?:nova-jars|Nova-\d+L-jar)(?:-\d+)?\.(?:webp|png)$/i.test(
    src,
  );
}

export const novaJarBySize: Record<string, string> = {
  "10": media.nova10L,
  "15": media.nova15L,
  "20": media.nova20L,
};
