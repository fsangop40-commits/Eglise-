import Link from "next/link";

const VERSETS_DU_JOUR = [
  { texte: "Car là où deux ou trois sont assemblés en mon nom, je suis au milieu d'eux.", reference: "Matthieu 18:20" },
  { texte: "Que chacun agisse selon qu'il l'a résolu en son cœur, sans tristesse ni contrainte, car Dieu aime celui qui donne avec joie.", reference: "2 Corinthiens 9:7" },
  { texte: "Persévérez dans la prière, veillez-y avec actions de grâces.", reference: "Colossiens 4:2" },
];

function versetDuJour() {
  const jour = new Date().getDate();
  return VERSETS_DU_JOUR[jour % VERSETS_DU_JOUR.length];
}

export default function Accueil() {
  const verset = versetDuJour();
  const aujourdHui = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <main className="relative min-h-dvh overflow-hidden bg-ink-950 text-parchment flex flex-col">
      {/* Fond : voûte de lumière stylisée en pur CSS, pas de dépendance à une image externe */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 60% at 50% -10%, rgba(217,182,92,0.25), transparent 60%), linear-gradient(180deg, #0B1220 0%, #111C33 55%, #0B1220 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, transparent, #D9B65C, transparent)" }}
      />

      <header className="relative z-10 flex items-center justify-between px-6 pt-8">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold-500/60 font-display text-lg text-gold-400">
            ✝
          </span>
          <span className="font-display text-xl tracking-wide">
            ÉGLISE<span className="text-gold-400">+</span>
          </span>
        </div>
        <time className="text-xs capitalize text-parchment/60">{aujourdHui}</time>
      </header>

      <section className="relative z-10 flex flex-1 flex-col justify-center px-6 py-16 text-center">
        <p className="font-display text-sm uppercase tracking-[0.3em] text-gold-400/90">Bienvenue</p>
        <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
          Servir l'Église,
          <br /> avec ordre et excellence
        </h1>

        <blockquote className="mx-auto mt-10 max-w-sm border-l-2 border-gold-500/60 pl-4 text-left">
          <p className="font-display text-lg italic text-parchment/90">« {verset.texte} »</p>
          <cite className="mt-2 block text-xs not-italic tracking-wide text-gold-400/80">{verset.reference}</cite>
        </blockquote>

        <div className="mx-auto mt-12 flex w-full max-w-xs flex-col gap-3">
          <Link
            href="/login"
            className="rounded-xl2 bg-gold-500 px-6 py-3 text-center font-semibold text-ink-950 shadow-card transition hover:bg-gold-400"
          >
            Se connecter
          </Link>
          <p className="text-xs text-parchment/50">
            Administrateur · Secrétaire · Pasteur
          </p>
        </div>
      </section>

      <footer className="relative z-10 pb-6 text-center text-[11px] text-parchment/40">
        ÉGLISE+ — Plateforme de gestion d'église
      </footer>
    </main>
  );
}
