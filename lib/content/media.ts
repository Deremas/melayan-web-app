/** First-party and approved product imagery under /public/images/images. */
export const media = {
  injectionRoom: "/images/images/Injection-room-production.png",
  jarDispatch: "/images/images/jar-dispatch.png",
  jarInHome: "/images/images/jar-in-home.png",
  jarInOffice: "/images/images/Jar-in-office.png",
  jarWashingLine: "/images/images/jar-washing-line.png",
  jarFillingCapping: "/images/images/jar-water-filling-capping.png",
  jarPouring: "/images/images/jar-water-pouring.png",
  jarsInWarehouse: "/images/images/Jars-in-warehouse.png",
  finishedGoodsStore: "/images/images/jaw-in-fg-store.png",
  nova10L: "/images/images/Nova-10L-jar.png",
  nova15L: "/images/images/Nova-15L-jar.png",
  nova20L: "/images/images/Nova-20L-jar.png",
  novaJars: "/images/images/nova-jars.png",
  novaQcTest: "/images/images/nova-qc-test.png",
  pureWaterSplash: "/images/images/pure-water-splash.png",
  waterMountain: "/images/images/water-mountian.png",
  /** Kept for agro until dedicated Melex photography is supplied. */
  agroProcessing: "/images/homepage/agro-processing.webp",
} as const;

export function isProductDisplayImage(src: string) {
  return (
    src.includes("/images/images/nova-jars.png") ||
    /\/images\/images\/Nova-\d+L-jar\.png$/i.test(src)
  );
}

export const novaJarBySize: Record<string, string> = {
  "10": media.nova10L,
  "15": media.nova15L,
  "20": media.nova20L,
};
