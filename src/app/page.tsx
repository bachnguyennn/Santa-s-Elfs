import type { Metadata } from "next";
import { IllustratedAction } from "@/components/workshop/illustrated-action";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/ui/page-shell";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "SantaElf: free Secret Santa, drawn by elves" },
};

/** Each step is shown by the object it involves; the draw is the closing payoff, set apart below. */
const STEPS = [
  { title: "Start a group", body: "Give your group a name. You can add a budget and a date for swapping gifts. We’ll email you your organizer link.", art: "Pencil" },
  { title: "Share one invite link", body: "Paste it in the group chat. You can choose to approve people before they join.", art: "StampAndEnv" },
  { title: "Pick pairs to keep apart", body: "If two people shouldn’t draw each other, add them as a pair. This works for partners or housemates.", art: "ElfWave" },
];

const RULES = [
  { title: "Nobody sees the full list", body: "Even the organizer can’t see all the matches. If someone drops out, the organizer can use an emailed code to check that person’s match. We record each lookup." },
  { title: "People may still guess", body: "Your messages are signed with an alias. In a small group, the person you drew might recognize you from what you write or give them." },
  { title: "Free, for 3 to 20 people", body: "Open the private link in your email. There’s nothing to install and you don’t need an account." },
  { title: "When we delete your group", body: "Groups and everything in them are deleted automatically 60 days after the exchange." },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section aria-labelledby="hero-title" className="border-b-[6px] border-teal bg-buttercream text-oxblood">
          <div className="mx-auto grid max-w-[76rem] items-center gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:py-14">
            <div>
              <h1 id="hero-title" className="font-display text-[clamp(2.75rem,13vw,3.5rem)] leading-[0.95] font-bold text-balance sm:text-[clamp(3.5rem,8vw,5.5rem)] sm:leading-[0.92]">
                Secret Santa <span className="block">starts here.</span>
              </h1>
              <p className="mt-5 max-w-[42ch] text-lg leading-snug text-teal sm:text-xl">
                Run a free gift exchange for 3 to 20 people. Share an invite link with your group and draw names when everyone’s in. Nobody needs an account.
              </p>
              <Link href="/new" className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-7")}>Start a group</Link>
              <p className="mt-5 max-w-[42ch] text-ink-soft">
                Got an invite? Open the link from your email or group chat, or{" "}
                <Link href="/recover" className="font-bold text-teal underline decoration-2 underline-offset-4 hover:decoration-teal/60">
                  get your link sent again
                </Link>
                .
              </p>
            </div>
            <div className="relative mx-auto aspect-[1.16] w-full max-w-[32rem]">
              <div className="absolute inset-y-0 left-[9%] aspect-square rounded-full bg-cream-300" />
              <Image src="/art/SantaStanding.webp" alt="" width={340} height={435} unoptimized loading="eager" className="absolute top-0 left-0 h-full w-[52%] object-contain" />
              <IllustratedAction scene="ribbon" />
            </div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="bg-cream-50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
            <h2 id="how-title" className="font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[0.95] font-bold text-oxblood">
              How it works
            </h2>
            <ol className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_auto_auto_1fr] lg:gap-x-12 lg:gap-y-0">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[5.5rem_1fr] items-center gap-4 sm:grid-cols-1 sm:items-start lg:col-start-1 lg:grid-cols-[6.5rem_1fr] lg:items-center lg:gap-6 lg:border-line lg:py-5 lg:first:pt-0 lg:[&:not(:first-child)]:border-t">
                  <Image src={`/art/${s.art}.webp`} alt="" width={176} height={132} unoptimized className="h-20 w-full object-contain sm:h-28 sm:w-auto sm:justify-self-start lg:h-20 lg:w-full" />
                  <div>
                    <h3 className="flex items-baseline gap-2.5 font-bold text-ink">
                      <span aria-hidden className="font-display text-3xl leading-none text-persimmon-dark">{i + 1}</span>
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.title}
                    </h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
              <li className="on-dark rounded-card bg-oxblood px-6 pt-7 pb-8 text-buttercream shadow-[0_4px_0_var(--color-oxblood-deep),0_22px_40px_-18px_rgb(48_28_34/0.55)] sm:col-span-3 sm:mt-4 sm:px-10 sm:py-10 lg:col-span-1 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-start">
                <h3 className="flex items-baseline gap-3 font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[0.95] font-bold">
                  <span aria-hidden className="text-brass">4</span>
                  <span className="sr-only">Step 4: </span>
                  Let the elves draw
                </h3>
                <div className="mt-4 grid items-center gap-6 sm:grid-cols-[1fr_auto]">
                  <p className="max-w-[34ch] text-lg leading-relaxed">
                    Draw names when everyone’s in, or set a time in advance. Each person gets a private envelope with the name they drew.
                  </p>
                  <Image src="/art/OpenFilledEnv.webp" alt="" width={260} height={200} unoptimized className="h-36 w-auto justify-self-center -rotate-3 object-contain sm:h-44 lg:h-40 xl:h-48" />
                </div>
                <Link href="/new" className={cn(buttonVariants({ variant: "light", size: "lg" }), "mt-7 w-full sm:w-auto")}>Start a group</Link>
              </li>
            </ol>
          </div>
        </section>

        <section aria-labelledby="private-title" className="bg-parchment">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
            <div className="rounded-lg border border-paper-line bg-cream-50 px-5 py-7 text-ink shadow-[0_3px_0_#d6c4a5,0_10px_22px_-14px_rgb(96_55_30/0.45)] sm:px-10 sm:py-10">
              <h2 id="private-title" className="font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[0.95] font-bold text-teal-deep">How we keep it private</h2>
              <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
                {RULES.map((r) => (
                  <li key={r.title} className="border-t border-teal/20 py-5">
                    <h3 className="font-bold">{r.title}</h3>
                    <p className="mt-1 max-w-[52ch] leading-relaxed text-ink-soft">{r.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="return-title" className="border-t border-teal/20 bg-teal-wash">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-12 sm:grid-cols-[10rem_1fr] sm:gap-10 sm:px-8 sm:py-14">
            <Image src="/art/ClosedEnv.webp" alt="" width={224} height={150} unoptimized
              className="h-20 w-auto -rotate-6 object-contain sm:h-auto sm:w-full" />
            <div>
              <h2 id="return-title" className="font-display text-4xl leading-none font-bold text-teal-deep sm:text-5xl">
                Already in an exchange?
              </h2>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-ink">
                Your private link takes you back to your exchange. Lost the email? We can send you a fresh link.
              </p>
              <Link href="/recover" className={cn(buttonVariants({ variant: "secondary" }), "mt-5")}>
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
