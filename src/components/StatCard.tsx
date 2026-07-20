import { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  valeur,
  icon: Icon,
  tendance,
}: {
  label: string;
  valeur: string | number;
  icon: LucideIcon;
  tendance?: string;
}) {
  return (
    <div className="rounded-xl2 bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-ink-900/50">{label}</span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-500/10 text-gold-600">
          <Icon size={16} />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl text-ink-950">{valeur}</p>
      {tendance && <p className="mt-1 text-xs text-emerald-600">{tendance}</p>}
    </div>
  );
}
