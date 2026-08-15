import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

type ResponsiveImageProps = Omit<ImageProps, "fill" | "width" | "height"> & {
  className?: string;
  imageClassName?: string;
  aspect?: "landscape" | "portrait" | "square" | "wide";
  focalPosition?: string;
};

const aspectClasses = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  wide: "aspect-[16/9]",
};

export function ResponsiveImage({
  alt,
  aspect = "landscape",
  className,
  imageClassName,
  focalPosition = "50% 50%",
  sizes = "(max-width: 768px) 100vw, 50vw",
  ...props
}: ResponsiveImageProps) {
  return (
    <figure
      className={cn(
        "relative isolate overflow-hidden bg-surface-muted",
        aspectClasses[aspect],
        className,
      )}
    >
      <Image
        alt={alt}
        fill
        sizes={sizes}
        className={cn("object-cover", imageClassName)}
        style={{ objectPosition: focalPosition }}
        {...props}
      />
    </figure>
  );
}
