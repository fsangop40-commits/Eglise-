"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { EnTeteDashboard, BarreNavigationMobile } from "@/components/Nav";

type ChampsPresence =
  | "hommes" | "femmes" | "jeunes_hommes" | "jeunes_femmes"
  | "garcons" | "filles" | "visiteurs_hommes" | "visiteurs_femmes";

type ChampsFinance =
  | "offrande" | "dime" | "offrande_action_grace" | "offrande_speciale" | "autres";

const CHAMPS_PRESENCE: { cle: ChampsPresence; label: string }[] = [
  { cle: "hommes", label: "Hommes" },
  { cle: "femmes", label: "Femmes" },
  { cle: "jeunes_hommes", label: "Jeunes hommes" },
  { cle: "jeunes_femmes", label: "Jeunes femmes" },
  { cle: "garcons", label: "Garçons" },
  { cle: "filles", label: "Filles" },
  { cle: "visiteurs_hommes", label: "Visiteurs (H)" },
  { cle: "visiteurs_femmes", label: "Visiteurs (F)" },
];

const CHAMPS_FINANCE: { cle: ChampsFinance; label: string }[] = [
  { cle: "offrande", label: "Offrande" },
  { cle: "dime", label: "Dîme" },
  { cle: "offrande_action_grace", label: "Offrande d'action de grâce" },
  { cle: "offrande_speciale", label: "Offrande spéciale" },
  { cle: "autres", label: "Autres contributions" },
];

export default function NouveauCulte() {
  const router = useRouter();
  const [enregistrement, setEnregistrement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const [infos, setInfos] = useState({
    date: new Date().toISOString().slice(0, 10),
    titre: "",
    theme: "",
    verset: "",
    predicateur: "",
    moderateur: "",
    priere_ouverture: "",
    priere_fermeture: "",
  });

  const [presence, setPresence] = useState<Record<ChampsPresence, number>>({
    hommes: 0, femmes: 0, jeunes_hommes: 0, jeunes_femmes: 0,
    garcons: 0, filles: 0, visiteurs_hommes: 0, visiteurs_femmes: 0,
  });

  const [finance, setFinance] = useState<Record<ChampsFinance, number>>({
    offrande: 0, dime: 0, offrande_action_grace: 0, offrande_speciale: 0, autres: 0,
  });

  const totaux = useMemo(() => {
    const totalAdultes = presence.hommes + presence.femmes;
    const totalJeunes = presence.jeunes_hommes + presence.jeunes_femmes;
    const totalEnfants = presence.garcons + presence.filles;
    const totalVisiteurs = presence.visiteurs_hommes + presence.visiteurs_femmes;
    const totalPresence = totalAdultes + totalJeunes + totalEnfants + totalVisiteurs;
    const totalOffrandes = Object.values(finance).reduce((a, b) => a + b, 0);
    return { totalAdultes, totalJeunes, totalEnfants, totalVisiteurs, totalPresence, totalOffrandes };
  }, [presence, finance]);

  async function enregistrer(statut: "brouillon" | "archive") {
    setErreur(null);
    if (!infos.titre.trim()) {
      setErreur("Le titre du culte est obligatoire.");
      return;
    }
    setEnregistrement(true);
    const { data: userData } = await supabase.auth.getUser();
    const { data: profil } = await supabase
      .from("profiles")
      .select("church_id")
      .eq("id", userData.user?.id)
      .single();

    const { data: culte, error: erreurCulte } = await supabase
      .from("cultes")
      .insert({ ...infos, church_id: profil?.church_id, statut, created_by: userData.user?.id })
      .select()
      .single();

    if (erreurCulte || !culte) {
      setErreur("Impossible d'enregistrer le culte. Réessayez.");
      setEnregistrement(false);
      return;
    }

    await Promise.all([
      supabase.from("presences").insert({ culte_id: culte.id, ...presence }),
      supabase.from("finances").insert({ culte_id: culte.id, ...finance }),
    ]);

    setEnregistrement(false);
    router.push(statut === "archive" ? "/dashboard" : "/dashboard/culte/nouveau");
  }

  return (
    <div className="min-h-dvh bg-parchment pb-24">
      <EnTeteDashboard titre="Nouveau culte" />

      <main className="mx-auto max-w-2xl space-y-6 px-5 py-6">
        <section className="rounded-xl2 bg-white p-5 shadow-card">
          <h2 className="mb-4 font-display text-lg text-ink-950">Informations générales</h2>
          <div className="grid grid-cols-2 gap-3">
            <Champ label="Date" type="date" value={infos.date}
              onChange={(v) => setInfos({ ...infos, date: v })} span2 />
            <Champ label="Titre du culte" value={infos.titre}
              onChange={(v) => setInfos({ ...infos, titre: v })} span2 />
            <Champ label="Thème" value={infos.theme} onChange={(v) => setInfos({ ...infos, theme: v })} span2 />
            <Champ label="Verset biblique" value={infos.verset}
              onChange={(v) => setInfos({ ...infos, verset: v })} span2 />
            <Champ label="Prédicateur" value={infos.predicateur} onChange={(v) => setInfos({ ...infos, predicateur: v })} />
            <Champ label="Modérateur" value={infos.moderateur} onChange={(v) => setInfos({ ...infos, moderateur: v })} />
            <Champ label="Prière d'ouverture" value={infos.priere_ouverture}
              onChange={(v) => setInfos({ ...infos, priere_ouverture: v })} span2 />
            <Champ label="Prière de fermeture" value={infos.priere_fermeture}
              onChange={(v) => setInfos({ ...infos, priere_fermeture: v })} span2 />
          </div>
        </section>

        <section className="rounded-xl2 bg-white p-5 shadow-card">
          <h2 className="mb-4 font-display text-lg text-ink-950">Présences</h2>
          <div className="grid grid-cols-2 gap-3">
            {CHAMPS_PRESENCE.map(({ cle, label }) => (
              <ChampNombre
                key={cle}
                label={label}
                value={presence[cle]}
                onChange={(v) => setPresence({ ...presence, [cle]: v })}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-parchment p-3 text-sm sm:grid-cols-4">
            <Totaux label="Adultes" valeur={totaux.totalAdultes} />
            <Totaux label="Jeunes" valeur={totaux.totalJeunes} />
            <Totaux label="Enfants" valeur={totaux.totalEnfants} />
            <Totaux label="Visiteurs" valeur={totaux.totalVisiteurs} />
          </div>
          <p className="mt-3 text-right font-display text-2xl text-ink-950">
            Total : {totaux.totalPresence}
          </p>
        </section>

        <section className="rounded-xl2 bg-white p-5 shadow-card">
          <h2 className="mb-4 font-display text-lg text-ink-950">Finances</h2>
          <div className="grid grid-cols-2 gap-3">
            {CHAMPS_FINANCE.map(({ cle, label }) => (
              <ChampNombre
                key={cle}
                label={label}
                value={finance[cle]}
                onChange={(v) => setFinance({ ...finance, [cle]: v })}
              />
            ))}
          </div>
          <p className="mt-3 text-right font-display text-2xl text-ink-950">
            Total : {totaux.totalOffrandes.toLocaleString("fr-FR")} €
          </p>
        </section>

        {erreur && <p className="text-sm text-red-600">{erreur}</p>}

        <div className="flex gap-3">
          <button
            onClick={() => enregistrer("brouillon")}
            disabled={enregistrement}
            className="flex-1 rounded-xl2 border border-ink-950/15 py-3 font-semibold text-ink-950 disabled:opacity-60"
          >
            Enregistrer en brouillon
          </button>
          <button
            onClick={() => enregistrer("archive")}
            disabled={enregistrement}
            className="flex-1 rounded-xl2 bg-gold-500 py-3 font-semibold text-ink-950 shadow-card disabled:opacity-60"
          >
            {enregistrement ? "Enregistrement..." : "Archiver le culte"}
          </button>
        </div>
      </main>

      <BarreNavigationMobile />
    </div>
  );
}

function Champ({
  label, value, onChange, type = "text", span2 = false,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; span2?: boolean }) {
  return (
    <label className={span2 ? "col-span-2 block" : "block"}>
      <span className="mb-1 block text-xs font-medium text-ink-900/60">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-ink-950/15 px-3 py-2 text-sm outline-none focus:border-gold-500"
      />
    </label>
  );
}

function ChampNombre({
  label, value, onChange,
}: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-ink-900/60">{label}</span>
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full rounded-lg border border-ink-950/15 px-3 py-2 text-sm outline-none focus:border-gold-500"
      />
    </label>
  );
}

function Totaux({ label, valeur }: { label: string; valeur: number }) {
  return (
    <div className="text-center">
      <p className="text-[11px] uppercase text-ink-900/50">{label}</p>
      <p className="font-display text-lg text-ink-950">{valeur}</p>
    </div>
  );
}
