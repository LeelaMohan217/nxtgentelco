"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

function legacyCopy(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

/**
 * Copies `text` to the clipboard. The label swaps to "Copied" with a check for 1.5s, and the
 * change is announced to screen readers. Falls back quietly where the Clipboard API is blocked.
 */
export default function CopyButton({ text, label = "Copy", className = "" }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = window.setTimeout(() => setState("idle"), 1500);
    return () => window.clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      // Clipboard API blocked (embedded frame, permissions policy): fall back to the older
      // select-and-copy route, which only needs the click itself.
      setState(legacyCopy(text) ? "copied" : "failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`relative flex items-center gap-1.5 rounded-md px-2 text-xs text-slate-2 transition-colors hover:bg-hover hover:text-ink after:absolute after:inset-x-0 after:-inset-y-2.5 after:content-[''] ${className}`}
    >
      {state === "copied" ? <Check size={13} aria-hidden className="text-emerald-700" /> : <Copy size={13} aria-hidden />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : label}</span>
    </button>
  );
}
