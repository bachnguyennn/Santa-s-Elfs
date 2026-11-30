import type { Metadata } from "next";
import { IllustratedAction } from "@/components/workshop/illustrated-action";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/ui/page-shell";
import { WorkshopEntranceLink } from "@/components/workshop/door-entry";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "SantaElf: free Secret Santa, drawn by elves" },
};

const STEPS = [
  { title: "Start a group", body: "Name it, set a budget and pick the exchange date. We email you a private organizer link." },
  { title: "Share one invite link", body: "Paste it in the group chat. Approve each person first if you like." },
  { title: "Keep a few people apart", body: "Add exclusions so partners or housemates don’t draw each other." },
  { title: "Let the elves draw", body: "Draw now or at a set time. Everyone opens a sealed envelope with their person inside." },
];

const RULES = [
  { title: "Nobody sees the full list", body: "That includes the organizer. If someone disappears, the organizer can look up that one match with a code sent to their email, and the lookup is logged." },
  { title: "People may still guess", body: "Your person sees your secret alias, not your name. In a small group they might still work it out from your messages or your gift." },
  { title: "Free, for 3 to 20 people", body: "You don’t sign up, install an app or pay. You get in with the private link we email you." },
  { title: "Gone after the gifts", body: "Groups and everything in them are deleted automatically 60 days after the exchange." },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section aria-labelledby="hero-title" className="border-b-[6px] border-teal bg-buttercream text-oxblood">
          <div className="mx-auto grid max-w-[76rem] items-center gap-9 px-5 py-8 sm:px-8 lg:min-h-[38rem] lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:py-16">
            <div>
              <h1 id="hero-title" className="font-display text-[clamp(4rem,8vw,6.55rem)] leading-[1] font-bold">
                Secret Santa <span className="block">starts here.</span>
              </h1>
              <p className="mt-5 max-w-[42ch] text-lg leading-snug text-teal sm:text-[1.375rem]">
                Start a group, share one invite link, and the elves draw names. Free, no accounts, for 3 to 20 people.
              </p>
              <WorkshopEntranceLink className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-7")}>Start a group</WorkshopEntranceLink>
            </div>
            <div className="relative mx-auto aspect-[1.16] w-full max-w-[32rem]">
              <div className="absolute inset-y-0 left-[9%] aspect-square rounded-full bg-[#ecd5a2]" />
              <Image src="/art/SantaStanding.webp" alt="" width={340} height={435} unoptimized loading="eager" className="absolute top-0 left-0 h-full w-[52%] object-contain" />
              <IllustratedAction scene="ribbon" />
            </div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="bg-cream-50">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0 py-2 lg:pr-6">
              <h2 id="how-title" className="font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[0.95] font-bold text-oxblood">
                How it works
              </h2>
              <ol className="mt-5 divide-y divide-line">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex gap-4 py-4">
                    <span aria-hidden className="font-display text-3xl leading-none font-bold text-persimmon-dark">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-ink">
                        <span className="sr-only">Step {i + 1}: </span>
                        {s.title}
                      </h3>
                      <p className="mt-1 leading-relaxed text-ink-700">{s.body}</p>
                      {i === 1 && <Image src="/art/OpenFilledEnv.webp" alt="" unoptimized width={112} height={88} className="mt-3 h-20 w-28 object-contain" />}
                    </div>
                  </li>
                ))}
              </ol>
              <WorkshopEntranceLink className={cn(buttonVariants({ variant: "primary" }), "mt-4 w-full sm:w-auto")}>Start a group</WorkshopEntranceLink>
            </div>
            <div className="min-w-0 border-t border-paper-line pt-8 text-ink lg:border-t-0 lg:border-l lg:pt-2 lg:pl-12">
              <h2 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[0.95] font-bold text-teal-deep">How we keep it private</h2>
              <ul className="mt-5 divide-y divide-teal/20">
                {RULES.map((r) => (
                  <li key={r.title} className="py-4">
                    <h3 className="font-bold">{r.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-700">{r.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="return-title" className="border-t border-teal/20 bg-teal-wash">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-12 sm:grid-cols-[12rem_1fr] sm:gap-12 sm:px-8 sm:py-16">
            <Image src="/art/ClosedEnv.webp" alt="" width={224} height={150} unoptimized
              className="h-24 w-auto -rotate-6 object-contain sm:h-auto sm:w-full" />
            <div>
              <h2 id="return-title" className="font-display text-4xl leading-none font-bold text-teal-deep sm:text-5xl">
                Already in an exchange?
              </h2>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-ink">
                Your private link takes you back to your exchange. Lost the email? We can send you a fresh link.
              </p>
              <Link href="/recover" className={cn(buttonVariants({ variant: "primary" }), "mt-5")}>
                Recover my link
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter showHome={false} />
    </div>
  );
}
