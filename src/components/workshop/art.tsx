import { IllustratedAction } from "./illustrated-action";
import Image from "next/image";
import * as React from "react";
import { cn } from "@/lib/utils";

export function ElfFigure({ className }: { className?: string }) {
  return <Image src="/art/ElfWave.webp" unoptimized width={160} height={160} alt="" className={cn("h-auto w-32 object-contain", className)} />;
}

/** Shared interior heading. Illustrations never carry exchange or participant data. */
export function PostalBanner({ illustration, children }: {
  illustration: "StampAndEnv" | "FlatStampedEnv" | "ElfWave" | "ClosedEnv" | "OpenEmptyEnv" | "stamp-action";
  children: React.ReactNode;
}) {
  return (
    <div className="border-b-[6px] border-teal bg-buttercream text-oxblood">
      {/* The stamp sits beside the heading on phones too, so the setup form starts in the first screen. */}
      <div className={cn("mx-auto grid max-w-[76rem] gap-4 px-5 py-7 sm:grid-cols-[minmax(0,1fr)_28%] sm:items-center sm:px-8 sm:py-10", illustration === "stamp-action" && "grid-cols-[minmax(0,1fr)_8.5rem] items-center py-5")}>
        <div className="min-w-0 break-words">{children}</div>
        {illustration === "stamp-action" ? <IllustratedAction scene="stamp" /> : <Image src={`/art/${illustration}.webp`} unoptimized alt="" width={295} height={240} className="h-28 w-40 justify-self-end object-contain sm:h-44 sm:w-full lg:h-52" />}
      </div>
    </div>
  );
}
