"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

function Layer({ name, className }: { name: string; className?: string }) {
  return (
    <Image
      src={`/art/${name}.webp`}
      alt=""
      width={460}
      height={330}
      unoptimized
      loading="eager"
      draggable={false}
      className={cn("absolute inset-0 size-full object-contain", className)}
    />
  );
}

/** Paper-theatre cutouts swap on a discrete beat. Replaying only restarts the illustration. */
export function IllustratedAction({ scene }: { scene: "ribbon" | "stamp" }) {
  const [plays, setPlays] = useState(0);
  const ribbon = scene === "ribbon";
  return (
    <>
      <button type="button" onClick={() => setPlays(count => count + 1)}
        className={cn("group relative block rounded-lg text-teal", ribbon
          ? "absolute right-0 bottom-0 h-[69%] w-[59%]"
          : "h-32 w-full justify-self-end sm:h-52")}>
        <span key={plays} aria-hidden="true" data-played={plays > 0} className="workshop-cutouts absolute inset-x-0 top-0 bottom-11">
          <span className="cutout-ready absolute inset-0">
            {ribbon ? <Layer name="ElfPrePull" /> : <>
              <Layer name="FlatClosedEnv" className="top-[65%] h-[35%]" />
              <Layer name="Stamper" className="top-[33%] left-[33%] h-[41%] w-[25%]" />
              <Layer name="SantaGlove" className="left-[47%] h-[50%] w-[48%]" />
            </>}
          </span>
          <span className="cutout-action absolute inset-0">
            {ribbon ? <Layer name="ElfPull" /> : <>
              <Layer name="FlatClosedEnv" className="top-[65%] h-[35%]" />
              <Layer name="SantaStampCombined" className="left-[25%] h-[78%] w-[65%]" />
            </>}
          </span>
          <span className="cutout-settled absolute inset-0">
            <Layer name={ribbon ? "ElfPostPull" : "FlatStampedEnv"} className={ribbon ? "" : "top-[65%] h-[35%]"} />
          </span>
        </span>
        <span className="absolute inset-x-0 bottom-0 flex min-h-11 items-center justify-center text-center text-sm leading-tight font-bold underline decoration-teal/50 underline-offset-4 group-hover:decoration-teal">
          {ribbon ? "Tie the bow" : "Stamp the envelope"}
        </span>
      </button>
      <span role="status" className="sr-only">
        {/* Keyed so a replay replaces the node and screen readers announce it again. */}
        {plays > 0 && <span key={plays}>{ribbon ? "The elf pulls the ribbon tight and the bow is tied." : "A wax seal closes the envelope."}</span>}
      </span>
    </>
  );
}
