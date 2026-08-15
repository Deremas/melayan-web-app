"use client";

import { ExternalLink, FileText, X } from "lucide-react";
import Image from "next/image";
import { useId, useRef } from "react";

import {
  isLocalPublicAsset,
  isRasterAsset,
  isSafePublicAssetUrl,
} from "@/lib/media/asset";

export function DocumentViewer({ fileUrl, title }: { fileUrl: string; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const safeFileUrl = isSafePublicAssetUrl(fileUrl) ? fileUrl : null;

  if (!safeFileUrl) return null;

  const isLocalImage = isLocalPublicAsset(safeFileUrl) && isRasterAsset(safeFileUrl);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex min-h-11 items-center gap-2 border border-border-strong px-4 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <FileText aria-hidden className="size-4" />
        View document
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto h-[min(94dvh,64rem)] w-[min(96vw,70rem)] max-w-none overflow-hidden border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/70 sm:h-[min(92dvh,64rem)] sm:w-[min(94vw,70rem)]"
      >
        <div className="flex h-full min-h-0 flex-col">
          <header className="flex min-h-16 items-center justify-between gap-3 border-b border-border px-3 py-2 sm:px-5">
            <h2 id={titleId} className="min-w-0 truncate text-sm font-semibold sm:text-base">
              {title}
            </h2>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={safeFileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 border border-border px-3 text-sm font-semibold hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <ExternalLink aria-hidden className="size-4" />
                <span className="hidden sm:inline">Open separately</span>
                <span className="sr-only sm:hidden">Open document separately</span>
              </a>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close document viewer"
                className="grid size-10 place-items-center border border-border hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
          </header>
          <div className="min-h-0 flex-1 overflow-auto bg-surface-muted">
            {isLocalImage ? (
              <Image
                src={safeFileUrl}
                alt={`${title} document`}
                width={1600}
                height={2200}
                className="mx-auto h-auto max-w-full"
              />
            ) : (
              <iframe
                src={safeFileUrl}
                title={`${title} document`}
                loading="lazy"
                className="size-full min-h-[30rem] border-0"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
