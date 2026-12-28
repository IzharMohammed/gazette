import { Users, ShieldCheck, Zap, Globe2 } from "lucide-react";

const stats = [
  {
    number: "25,000+",
    label: "Happy Clients",
    description: "Guided across India",
    icon: Users,
  },
  {
    number: "100%",
    label: "Confidential",
    description: "Restricted, careful document handling",
    icon: ShieldCheck,
  },
  {
    number: "Fast",
    label: "Processing",
    description: "Prompt drafting & dossier preparation",
    icon: Zap,
  },
  {
    number: "PAN India",
    label: "Service",
    description: "Covering all 28 states & 8 UTs",
    icon: Globe2,
  },
];

export function TrustStatsSection() {
  return (
    <section className="bg-black text-white py-12 md:py-16 border-y border-[var(--gold)]/30 relative overflow-hidden">
      <div className="container-shell relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group flex flex-col items-center text-center p-5 rounded-2xl bg-white/5 border border-white/15 transition-all hover:bg-white/10 hover:border-[var(--gold)] hover:-translate-y-1"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-[var(--gold)] text-black mb-3 shadow-md group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {stat.number}
                </div>
                <div className="text-sm font-bold text-[var(--gold)] uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
                <p className="text-xs text-zinc-300 mt-1 max-w-[190px] leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
