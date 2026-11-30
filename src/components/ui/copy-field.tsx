"use client";

import { Check, Copy } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * OWNER: design agent. A read-only value (invite link, code) with a Copy button.
 * Falls back to selecting the text when the Clipboard API is unavailable.
 * Announces "Copied" politely. Pass `label` (visible) — it names both the field and the button.
 */
export function CopyField({
  value,
  label,
  hint,
  id: idProp,
  className,
}: {
  value: string;
  label: string;
  hint?: string;
  id?: string;
  className?: string;
}) {
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [copied, setCopied] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const resetTimer = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFailed(false);
      setCopied(true); // confirmed immediately; the little envelope is only decoration
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Keep the link selectable and say how to copy it by hand.
      setCopied(false);
      setFailed(true);
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.9375rem] font-bold text-ink-900">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-ink-500">
          {hint}
        </p>
      )}
      <div className="flex rounded-md border border-line-strong bg-[#fffdf5]">
        <input
          ref={inputRef}
          id={id}
          readOnly
          value={value}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onFocus={(e) => e.currentTarget.select()}
          className="min-h-12 min-w-0 flex-1 rounded-l-xl bg-transparent px-4 font-mono text-sm text-ink-900 focus-visible:outline-offset-[-3px]"
        />
        <button
          type="button"
          onClick={copy}
          className={cn(
            "m-1 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-4 text-sm font-bold transition-colors",
            copied ? "bg-teal-wash text-teal-deep" : "bg-oxblood text-buttercream hover:bg-oxblood-soft",
          )}
        >
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? "Copied" : "Copy"}
          <span className="sr-only"> {label}</span>
        </button>
      </div>
      {failed && (
        <p role="status" className="text-sm font-bold text-cherry">
          Copying didn’t work here. The link is selected: press Ctrl+C (or ⌘C), or long-press to copy it.
        </p>
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${label} copied to clipboard` : ""}
      </span>
    </div>
  );
}
