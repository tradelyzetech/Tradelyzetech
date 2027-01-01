import { ShieldCheck, Globe2, Award, Sparkles } from "lucide-react";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: "IGI & GIA Certified",
    note: "Laser-inscribed grading dossier",
  },
  {
    icon: Globe2,
    title: "USA & Canada Insured",
    note: "Complimentary over $500 USD",
  },
  {
    icon: Award,
    title: "30-Day Returns",
    note: "Lifetime atelier warranty",
  },
  {
    icon: Sparkles,
    title: "Direct Atelier Value",
    note: "Live transparent metal pricing",
  },
];

export function TrustBar() {
  return (
    <section className="w-full bg-plum-noir text-pure-white border-y border-pure-white/15 py-6 md:py-7 px-4 sm:px-6 lg:px-8 xl:px-10 select-none">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, note }) => (
          <div key={title} className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-pure-white/25 bg-pure-white/[0.04]">
              <Icon className="h-4.5 w-4.5 text-pure-white" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pure-white">
                {title}
              </p>
              <p className="text-xs text-pure-white/70">{note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
