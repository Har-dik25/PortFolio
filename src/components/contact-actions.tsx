"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const copied = message === "Email address copied.";
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select the email address above to copy it.");
    }
  }
  return (
    <div className="copy-action enhance">
      <button className="copy-button" onClick={copy} aria-label="Copy email address">
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span className="copy-status" role="status">
        {message}
      </span>
    </div>
  );
}
