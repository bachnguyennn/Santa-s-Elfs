import { cn } from "@/lib/utils";

export function Invitation({
  name,
  organizer,
  compact = false,
  className,
}: {
  name: string;
  organizer?: string;
  compact?: boolean;
  className?: string;
}) {
  const shown = name.trim() || "Your group name";
  return (
    <div
      aria-hidden
      className={cn(
        "relative rounded-md border border-paper-line bg-cream-50 text-oxblood",
        compact ? "px-4 py-3" : "px-6 pt-6 pb-7",
        className,
      )}
    >
      {!compact && <span className="absolute inset-x-0 top-0 h-[5px] rounded-t-[4px] bg-[repeating-linear-gradient(120deg,#962e40_0_8px,#fff0cc_8px_16px,#145851_16px_24px,#fff0cc_24px_32px)]" />}
      <p
        className={cn(
          "font-hand leading-tight font-semibold break-words",
          compact ? "text-xl" : "text-[clamp(1.6rem,3.2vw,2.25rem)]",
          name.trim() ? "text-oxblood" : "text-ink-500",
        )}
      >
        {shown}
      </p>
      <p className={cn("text-ink-700", compact ? "mt-0.5 text-xs" : "mt-1 text-sm")}>A Secret Santa invitation</p>
      {!compact && (
        <p className="mt-4 border-t border-dashed border-[#c89a6b] pt-3 text-sm text-ink-700">
          {organizer?.trim() ? `From ${organizer.trim()}, with a private link for everyone.` : "Everyone gets a private link. Nobody needs an account."}
        </p>
      )}
    </div>
  );
}
