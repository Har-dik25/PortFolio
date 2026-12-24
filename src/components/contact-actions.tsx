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

export function ContactForm({ email }: { email: string }) {
  return (
    <form
      className="contact-form enhance"
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const subject = encodeURIComponent("Portfolio enquiry from " + fields.get("name"));
        const body = encodeURIComponent(
          fields.get("message") + "\n\n" + fields.get("name") + "\n" + fields.get("reply"),
        );
        window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
      }}
    >
      <h3>Get in touch</h3>
      <label>
        Your name
        <input
          type="text"
          autoComplete="name"
          name="name"
          required
          maxLength={80}
          placeholder="Name"
        />
      </label>
      <label>
        Email address
        <input
          type="email"
          name="reply"
          autoComplete="email"
          required
          maxLength={150}
          placeholder="you@example.com"
        />
      </label>
      <label>
        Message
        <textarea
          rows={3}
          name="message"
          placeholder="Tell me about the role or project"
          required
          maxLength={800}
        />
      </label>
      <button type="submit">
        <span className="roll">
          <span>Open email draft</span>
          <span aria-hidden="true">Open email draft</span>
        </span>
      </button>
      <p>Review and send your message in your email app.</p>
    </form>
  );
}
