"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLang } from "@/i18n/context";

interface MediaViewerProps {
  src: string;
  alt: string;
  /** Classes do botão que envolve a miniatura (tamanho, borda, raio). */
  className?: string;
  /** Classes da miniatura (object-fit/position). */
  thumbClassName?: string;
  sizes?: string;
}

/**
 * Miniatura clicável que abre o GIF ampliado num <dialog> nativo,
 * sem sair da página. Esc e clique fora fecham.
 */
export function MediaViewer({
  src,
  alt,
  className = "",
  thumbClassName = "object-contain",
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: MediaViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { lang } = useLang();
  const labels =
    lang === "pt" ? { open: "Ampliar", close: "Fechar" } : { open: "Enlarge", close: "Close" };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={`group/media relative block cursor-zoom-in overflow-hidden ${className}`}
        aria-label={`${labels.open}: ${alt}`}
      >
        <Image src={src} alt={alt} fill unoptimized sizes={sizes} className={thumbClassName} />
        <span
          className="absolute right-2 bottom-2 rounded-md border border-border-strong bg-background/80 px-2 py-0.5 font-mono text-[11px] text-muted opacity-0 backdrop-blur transition-opacity group-hover/media:opacity-100 group-focus-visible/media:opacity-100"
          aria-hidden="true"
        >
          {labels.open} ⤢
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="media-dialog m-auto max-h-[92dvh] max-w-[min(92vw,960px)] overflow-visible bg-transparent p-0 text-foreground"
        aria-label={alt}
      >
        <figure className="flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- GIF animado em tamanho natural */}
          <img
            src={src}
            alt={alt}
            className="max-h-[80dvh] w-auto max-w-full rounded-[14px] border border-border-strong"
          />
          <figcaption className="flex w-full items-center justify-between gap-4 text-sm text-muted">
            <span className="line-clamp-2">{alt}</span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="shrink-0 cursor-pointer rounded-[8px] border border-border-strong bg-surface px-3 py-1.5 text-foreground transition-colors hover:bg-surface-raised"
            >
              {labels.close} ✕
            </button>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
