import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PublicDirectoryFaqItem } from "@/lib/types";

export function ProfileFaqsSection({
  items,
  className,
}: {
  items: PublicDirectoryFaqItem[];
  className?: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section
      id="faqs"
      aria-labelledby="profile-faqs-heading"
      className={cn(
        "scroll-mt-24 rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] space-y-3.5",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <HelpCircle className="h-4 w-4 text-[#4F39F6]" aria-hidden="true" />
        <h2 id="profile-faqs-heading" className="text-base font-bold text-slate-900">
          Frequently asked questions
        </h2>
      </div>

      <div className="space-y-2.5">
        {items.map((item, idx) => (
          <details
            key={item.id}
            id={item.id}
            open={idx === 0}
            className="group rounded-2xl border border-slate-200/85 bg-white/95 shadow-2xs transition-colors duration-200 hover:border-indigo-200/90 open:border-indigo-300/90 open:bg-indigo-50/55"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-left text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:px-5 sm:text-[15px] [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-indigo-600"
                aria-hidden="true"
              />
            </summary>

            <div className="px-4 pb-4 text-sm leading-relaxed text-slate-600 sm:px-5 space-y-2.5">
              <p>{item.answer}</p>
              {item.links && item.links.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {item.links.map((lnk) => (
                    <a
                      key={`${item.id}-${lnk.href}`}
                      href={lnk.href}
                      target={lnk.href.startsWith("http") ? "_blank" : undefined}
                      rel={lnk.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-medium text-[#4F39F6] transition-colors hover:bg-indigo-50"
                    >
                      {lnk.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
