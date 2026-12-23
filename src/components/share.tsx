"use client";
import { Link2, Printer } from "lucide-react";
import { useState } from "react";
export function Share({ target, label = "Copy link" }: { target?: string; label?: string }) {
  const [state, set] = useState("");
  async function copy() {
    const url = new URL(target || location.href, location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      set("Copied");
      window.setTimeout(() => set(""), 2200);
    } catch {
      set(url);
    }
  }
  return (
    <div className="share-tool enhance">
      <button type="button" onClick={copy} className="text-link">
        <Link2 size={16} />
        <span aria-live="polite">{state === "Copied" ? "Link copied" : label}</span>
      </button>
      {state.startsWith("http") && (
        <input
          aria-label="Copy this link"
          readOnly
          onFocus={(e) => e.target.select()}
          value={state}
        />
      )}
    </div>
  );
}
export function PrintProfile() {
  return (
    <button className="quiet-action enhance" onClick={() => window.print()}>
      <Printer />
      Print overview
    </button>
  );
}
