"use client";

import { useEffect, useState } from "react";
import { Search, Phone } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { EnTeteDashboard, BarreNavigationMobile } from "@/components/Nav";
import type { Membre } from "@/lib/supabase/types";

export default function Membres() {
  const [membres, setMembres] = useState<Membre[]>([]);
  const [recherche, setRecherche] = useState("");
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    async function charger() {
      const { data } = await supabase
        .from("membres")
        .select("*")
        .ilike("nom_complet", `%${recherche}%`)
        .order("nom_complet");
      setMembres((data as Membre[]) ?? []);
      setChargement(false);
    }
    const debounce = setTimeout(charger, 250);
    return () => clearTimeout(debounce);
  }, [recherche]);

  return (
    <div className="min-h-dvh bg-parchment pb-24">
      <EnTeteDashboard titre="Membres" />

      <main className="mx-auto max-w-2xl px-5 py-6">
        <div className="relative mb-5">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-900/40" />
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher un membre..."
            className="w-full rounded-xl2 border border-ink-950/15 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-gold-500"
          />
        </div>

        {chargement && <p className="text-center text-sm text-ink-900/40">Chargement...</p>}
        {!chargement && membres.length === 0 && (
          <p className="text-center text-sm text-ink-900/40">Aucun membre trouvé.</p>
        )}

        <ul className="space-y-2">
          {membres.map((m) => (
            <li key={m.id} className="flex items-center justify-between rounded-xl2 bg-white p-4 shadow-card">
              <div>
                <p className="font-medium text-ink-950">{m.nom_complet}</p>
                <p className="text-xs text-ink-900/50">
                  {m.ministere || "Aucun ministère"} · {m.baptise ? "Baptisé(e)" : "Non baptisé(e)"}
                </p>
              </div>
              {m.telephone && (
                <a href={`tel:${m.telephone}`} className="rounded-full bg-gold-500/10 p-2 text-gold-600">
                  <Phone size={16} />
                </a>
              )}
            </li>
          ))}
        </ul>
      </main>

      <BarreNavigationMobile />
    </div>
  );
}
