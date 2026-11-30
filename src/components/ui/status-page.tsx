import * as React from "react";
import Image from "next/image";
import { SiteFooter, SiteHeader, SkipLink } from "./page-shell";

export function StatusPage({
  title,
  children,
  actions,
}: {
  title: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 bg-parchment pb-16 outline-none">
        <div className="mx-auto w-full max-w-xl px-4 pt-12 sm:px-8 sm:pt-16">
          <div className="rounded-lg border border-paper-line bg-cream-50 p-6 text-center shadow-[var(--shadow-lifted)] sm:p-9">
            <Image src="/art/FlatStampedEnv.webp" unoptimized width={108} height={92} alt="" className="mx-auto mb-5 h-20 w-28 object-contain" />
            <h1 className="font-display text-[clamp(2.25rem,7vw,3rem)] leading-[0.98] font-bold text-oxblood [text-wrap:balance]">{title}</h1>
            {children && <div className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-ink-700">{children}</div>}
            {actions && <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">{actions}</div>}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
