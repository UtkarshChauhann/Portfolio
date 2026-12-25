"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const attempt = useRef(0);
  useEffect(() => () => { clearTimeout(reset.current); attempt.current++; }, []);
  async function copyEmail() {
    const current = ++attempt.current;
    clearTimeout(reset.current);
    try {
      if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(email);
      if (current !== attempt.current) return;
      setState("copied");
      reset.current = setTimeout(() => setState("idle"), 2600);
    } catch {
      if (current === attempt.current) setState("manual");
    }
  }
  return <div className="copy-contact">
    <div className="copy-line"><span className="select-email">{email}</span>
      <button className="button secondary copy-button" type="button" onClick={copyEmail}>
        {state === "copied" ? <Check size={16} /> : <Copy size={16} />}
        {state === "copied" ? "Email copied" : "Copy Email"}
      </button>
    </div>
    <p className="copy-feedback" role="status" aria-live="polite">{state === "manual" ? "Select the address above and copy it manually." : <span className="sr-only">{state === "copied" ? "Email copied" : ""}</span>}</p>
    <noscript><style>{".copy-button{display:none}"}</style></noscript>
  </div>;
}
