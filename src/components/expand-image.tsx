"use client";
import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";

export function ExpandImage({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  return (
    <>
      <a
        className="expand-image"
        href={src}
        onClick={(e) => {
          if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || !ref.current?.showModal) return;
          e.preventDefault();
          ref.current.showModal();
        }}
      >
        {children}
        <span>
          <Maximize2 size={15} /> Enlarge
        </span>
      </a>
      <dialog
        className="viewer"
        aria-label="Expanded project image"
        ref={ref}
        onClose={() => setZoom(false)}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="viewer-bar">
          <button onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
            {zoom ? "Fit image" : "Zoom in"}
          </button>
          <button onClick={() => ref.current?.close()}>
            <X size={18} /> Close
          </button>
        </div>
        <div className={zoom ? "zoomed" : ""} tabIndex={0} role="region" aria-label="Project image">
          <Image src={src} alt={alt} width={1440} height={900} />
        </div>
      </dialog>
    </>
  );
}
