"use client";

import dynamic from "next/dynamic";
import { Box, X } from "lucide-react";
import { useRef, useState } from "react";
const DataViewer = dynamic(() => import("./data-viewer"), {
  ssr: false,
  loading: () => (
    <p className="loading-view" role="status">
      Preparing the data view…
    </p>
  ),
});
export function ViewerTrigger() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="explore-3d enhance"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <Box size={16} />
        Explore 3D
      </button>
      <dialog
        className="scene-dialog"
        ref={dialog}
        aria-label="3D data explorer"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div>
          <div className="scene-title">
            <strong>3D data explorer</strong>
            <button aria-label="Close explorer" onClick={() => dialog.current?.close()}>
              <X size={20} />
            </button>
          </div>
          {open && <DataViewer />}
        </div>
      </dialog>
    </>
  );
}
