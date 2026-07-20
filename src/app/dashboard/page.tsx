"use client";

import { useEffect, useState } from "react";
import { ChurchIcon, Users, UserPlus, Wallet, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { supabase } from "@/lib/supabase/client";
import { StatCard } from "@/components/StatCard";
import { EnTeteDashboard, BarreNavigationMobile } from "@/components/Nav";

type Resume = {
  totalCultes: number;
  totalPresence: number;
  totalVisiteurs: number;
  totalMembres: number;
  totalOffrandes: number;
};

export default function Dashboard() {
  const [resume, setResume] = useState<Resume | null>(null);
  const [evolution, setEvolution] = useState<{ mois: string; presence: number }[]>([]);

  useEffect(() => {
    async function charger() {
      // Ces requêtes supposent le schéma défini dans src/lib/supabase/schema.sql.
      const [{ count: nbCultes }, { count: nbMembres }, { count: nbVisiteurs }, { data: finances }] =
        await Promise.all([
          supabase.from("cultes").select("*", { count: "exact", head: true }),
          supabase.from("membres").select("*", { count: "exact", head: true }),
          supabase.from("visiteurs").select("*", { count: "exact", head: true }),
          supabase.from("finances").select("offrande,dime,offrande_action_grace,offrande_speciale,autres"),
        ]);

      const totalOffrandes = (finances ?? []).reduce(
        (s, f: any) => s + (f.offrande + f.dime + f.offrande_action_grace + f.offrande_speciale + f.autres),
        0
      );

      setResume({
        totalCultes: nbCultes ?? 0,
        totalPresence: 0, // à calculer via une vue SQL agrégée `vue_presence_totale`
        totalVisiteurs: nbVisiteurs ?? 0,
        totalMembres: nbMembres ?? 0,
        totalOffrandes,
      });
    }
    charger().catch(() => setResume({
      totalCultes: 0, totalPresence: 0, totalVisiteurs: 0, totalMembres: 0, totalOffrandes: 0,
    }));
  }, []);

  return (
    <div className="min-h-dvh bg-parchment pb-20">
      <EnTeteDashboard titre="Tableau de bord" />

      <main className="mx-auto max-w-3xl px-5 py-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="Cultes" valeur={resume?.totalCultes ?? "—"} icon={ChurchIcon} />
          <StatCard label="Membres" valeur={resume?.totalMembres ?? "—"} icon={Users} />
          <StatCard label="Visiteurs" valeur={resume?.totalVisiteurs ?? "—"} icon={UserPlus} />
          <StatCard
            label="Offrandes"
            valeur={resume ? `${resume.totalOffrandes.toLocaleString("fr-FR")} €` : "—"}
            icon={Wallet}
          />
        </div>

        <section className="mt-8 rounded-xl2 bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-gold-600" />
            <h2 className="font-display text-lg text-ink-950">Évolution de la présence</h2>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={evolution}>
                <XAxis dataKey="mois" stroke="#1B2C4D" fontSize={12} />
                <YAxis stroke="#1B2C4D" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="presence" stroke="#C79A3E" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          {evolution.length === 0 && (
            <p className="mt-2 text-center text-xs text-ink-900/40">
              Les données s'afficheront après l'enregistrement des premiers cultes.
            </p>
          )}
        </section>
      </main>

      <BarreNavigationMobile />
    </div>
  );
}
