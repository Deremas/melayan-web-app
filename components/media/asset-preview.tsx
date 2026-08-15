import { ExternalLink, FileImage, FileText } from "lucide-react";
import Image from "next/image";

import {
  assetKindLabel,
  isLocalPublicAsset,
  isPdfAsset,
  isRasterAsset,
  isSafePublicAssetUrl,
} from "@/lib/media/asset";
import { cn } from "@/lib/utils";

type AssetPreviewProps = {
  src?: string | null;
  mimeType?: string | null;
  alt?: string | null;
  className?: string;
  priority?: boolean;
  showLink?: boolean;
  fit?: "cover" | "contain";
};

export function AssetPreview({
  src,
  mimeType,
  alt,
  className,
  priority = false,
  showLink = false,
  fit = "cover",
}: AssetPreviewProps) {
  const safeSource = src && isSafePublicAssetUrl(src) ? src : null;
  const kind = safeSource ? assetKindLabel(safeSource, mimeType ?? undefined) : "No asset selected";
  const canRenderImage = Boolean(
    safeSource && isLocalPublicAsset(safeSource) && isRasterAsset(safeSource, mimeType ?? undefined),
  );

  return (
    <div className={cn("relative isolate overflow-hidden border border-border bg-surface-muted", className)}>
      {canRenderImage && safeSource ? (
        <Image
          src={safeSource}
          alt={alt ?? ""}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, 32rem"
          className={fit === "contain" ? "object-contain p-3" : "object-cover"}
        />
      ) : (
        <div className="flex size-full min-h-44 flex-col items-center justify-center gap-4 p-6 text-center">
          {safeSource && isRasterAsset(safeSource, mimeType ?? undefined) ? (
            <FileImage aria-hidden className="size-10 text-brand/55" strokeWidth={1.35} />
          ) : (
            <FileText aria-hidden className="size-10 text-brand/55" strokeWidth={1.35} />
          )}
          <div>
            <p className="text-sm font-semibold">{kind}</p>
            {safeSource && !isPdfAsset(safeSource, mimeType ?? undefined) ? (
              <p className="mt-1 max-w-xs break-words text-xs leading-5 text-text-muted">{safeSource}</p>
            ) : null}
          </div>
        </div>
      )}
      {showLink && safeSource ? (
        <a
          href={safeSource}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-3 right-3 z-10 inline-flex min-h-10 items-center gap-2 border border-border bg-surface/95 px-3 text-xs font-semibold text-brand shadow-sm hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Open asset <ExternalLink aria-hidden className="size-3.5" />
        </a>
      ) : null}
    </div>
  );
}
