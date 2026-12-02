import type { Metadata } from "next";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/ui/page-shell";
import { PostalBanner } from "@/components/workshop/art";
import { WorkshopDesk } from "./workshop-desk";

export const metadata: Metadata = {
  title: "Start a group",
  description: "Set up a free Secret Santa for 3 to 20 people in a couple of minutes. No account needed.",
};

/** Inside the Workshop: group setup at the writing desk. */
export default function NewGroupPage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 bg-parchment pb-16 outline-none">
        <PostalBanner illustration="stamp-action">
          <div className="max-w-prose">
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] font-bold">Start a group</h1>
            <p className="mt-2 max-w-[32ch] text-lg text-teal">Setup takes a couple of minutes. You won’t need an account, and you can edit your group settings before the draw.</p>
          </div>
        </PostalBanner>
        <WorkshopDesk />
      </main>
      <SiteFooter />
    </>
  );
}
