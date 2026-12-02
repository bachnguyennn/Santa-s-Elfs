"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import * as React from "react";
import { Alert } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
export interface EnvelopeLetter {
  recipientName: string;
  alias: string;
}

type Phase = "sealed" | "fetching" | "opening" | "open";
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Envelope({
  participantName,
  initial,
  requestLetter,
  errorMessage,
  children,
  className,
}: {
  participantName: string;
  initial: EnvelopeLetter | null;
  /** Asks the server for this participant's own letter. Called once. */
  requestLetter: () => Promise<EnvelopeLetter>;
  errorMessage?: (err: unknown) => string;
  /** What follows an opened letter (the recipient's wishlist, the next actions). */
  children?: (letter: EnvelopeLetter) => React.ReactNode;
  className?: string;
}) {
  const [letter, setLetter] = React.useState<EnvelopeLetter | null>(initial);
  const [phase, setPhase] = React.useState<Phase>(initial ? "open" : "sealed");
  const [slow, setSlow] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [announcement, setAnnouncement] = React.useState("");
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const sealRef = React.useRef<HTMLButtonElement>(null);
  const skipRef = React.useRef<HTMLButtonElement>(null);
  const skipped = React.useRef(false);
  const focusResult = React.useRef(false);

  React.useEffect(() => {
    if (phase === "fetching" || phase === "opening") skipRef.current?.focus();
    if (phase === "open" && focusResult.current) {
      focusResult.current = false;
      headingRef.current?.focus();
    }
    if (phase === "sealed" && error) sealRef.current?.focus();
    if (phase === "opening") {
      const timer = window.setTimeout(() => setPhase("open"), 350);
      return () => window.clearTimeout(timer);
    }
    if (phase === "fetching") {
      const timer = window.setTimeout(() => setSlow(true), 600);
      return () => window.clearTimeout(timer);
    }
  }, [phase, error]);

  async function open() {
    skipped.current = false;
    setError(null);
    setSlow(false);
    setPhase("fetching");
    setAnnouncement("Opening your envelope…");
    try {
      const value = await requestLetter();
      setLetter(value);
      setAnnouncement(`You’re the Secret Santa for ${value.recipientName}.`);
      focusResult.current = true;
      setPhase(skipped.current || reducedMotion() ? "open" : "opening");
    } catch (err) {
      setError(errorMessage?.(err) ?? "Your envelope didn’t open. Check your connection and try again.");
      setAnnouncement("");
      setPhase("sealed");
    } finally {
      setSlow(false);
    }
  }

  function skip() {
    skipped.current = true;
    if (phase === "opening") setPhase("open");
  }

  function replay() {
    focusResult.current = true;
    setPhase("opening");
  }

  const sealed = phase === "sealed";
  const animating = phase === "fetching" || phase === "opening";
  const showLetter = letter && (phase === "opening" || phase === "open");

  return (
    <div className={cn("relative", className)}>
      <p role="status" aria-live="polite" className="sr-only">{announcement}</p>
      <div className="mx-auto max-w-md text-center">
        {!showLetter && <Image src="/art/ClosedEnv.webp" unoptimized alt="" width={320} height={220} className="mx-auto h-40 w-full object-contain sm:h-48" />}
        {sealed && (
          <>
            <p className="my-3 font-hand text-xl text-oxblood">For {participantName}</p>
            <Button ref={sealRef} type="button" onClick={open}>Open my envelope</Button>
          </>
        )}
        {showLetter && (
          <>
            <div className="relative isolate mx-auto w-full max-w-80 pb-[min(30%,6rem)]">
              <Image src="/art/OpenEmptyEnv.webp" unoptimized width={360} height={323} alt="" className="absolute inset-x-0 bottom-0 -z-10 h-auto w-full" />
              <h2 ref={headingRef} tabIndex={-1} className={cn("relative mx-auto w-[88%] rounded-sm border border-paper-line bg-buttercream px-3 pt-5 pb-[min(30%,6rem)] outline-none", phase === "opening" && "recipient-letter-opening")}>
                <span className="block text-sm font-bold text-ink-700">You’re the Secret Santa for</span>
                <span dir="auto" className="mt-1 block font-hand text-3xl leading-tight font-semibold text-oxblood [overflow-wrap:anywhere]">
                  {letter.recipientName}
                </span>
              </h2>
              {/* Only the front pocket overlaps the insert. The sheet grows upward for longer names. */}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 aspect-[360/323] bg-[url('/art/OpenEmptyEnv.webp')] bg-contain bg-bottom bg-no-repeat [clip-path:polygon(0_41%,34%_65%,47%_53%,64%_64%,100%_36%,100%_100%,0_100%)]" />
            </div>
            <p className="mx-auto mt-4 max-w-[26ch] text-[0.9375rem] leading-snug text-ink-700">
              Your messages to them are signed{" "}
              <span className="font-hand text-xl font-semibold text-teal">{letter.alias}</span>
            </p>
          </>
        )}
      </div>

      <div className="mt-5 flex min-h-11 flex-col items-center gap-3 text-center">
        {sealed && !error && <p className="text-[0.9375rem] text-ink-700">Open it somewhere nobody’s peeking.</p>}
        {animating && (
          <button
            ref={skipRef}
            type="button"
            onClick={skip}
            className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-teal underline decoration-2 underline-offset-4 hover:bg-cream-100"
          >
            Skip animation
          </button>
        )}
        {slow && (
          <p className="inline-flex items-center gap-2 text-[0.9375rem] text-ink-700">
            <Spinner className="size-4" /> The elves are fetching your letter…
          </p>
        )}
        {phase === "open" && (
          <button
            type="button"
            onClick={replay}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold text-teal hover:bg-cream-100 motion-reduce:hidden"
          >
            <RotateCcw className="size-4" aria-hidden /> Open it again
          </button>
        )}
      </div>

      {error && (
        <Alert tone="error" title="Your envelope didn’t open" className="mx-auto mt-4 max-w-md text-left">
          {error}
        </Alert>
      )}

      {phase === "open" && letter && children?.(letter)}
    </div>
  );
}
