"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <button type="button" className="contact-action" onClick={copy} aria-label={`Copy ${label}`}>
      {status === "copied" ? <Check size={14} /> : <Copy size={14} />}
      <span aria-live="polite">{status === "copied" ? "Copied" : status === "failed" ? "Couldn't copy" : "Copy"}</span>
    </button>
  );
}
