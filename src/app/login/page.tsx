"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function Connexion() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);
    setChargement(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: motDePasse,
    });
    setChargement(false);
    if (error) {
      setErreur("Identifiants incorrects. Vérifiez votre e-mail et votre mot de passe.");
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-parchment px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-xl2 bg-white p-8 shadow-card">
        <div className="mb-8 text-center">
          <span className="font-display text-2xl text-ink-950">
            ÉGLISE<span className="text-gold-500">+</span>
          </span>
          <p className="mt-1 text-sm text-ink-700/70">Connexion à votre espace</p>
        </div>

        <label className="mb-1 block text-sm font-medium text-ink-900">E-mail</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg border border-ink-900/15 px-4 py-2.5 outline-none focus:border-gold-500"
          placeholder="vous@eglise.org"
        />

        <label className="mb-1 block text-sm font-medium text-ink-900">Mot de passe</label>
        <input
          type="password"
          required
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          className="mb-2 w-full rounded-lg border border-ink-900/15 px-4 py-2.5 outline-none focus:border-gold-500"
          placeholder="••••••••"
        />

        {erreur && <p className="mb-4 text-sm text-red-600">{erreur}</p>}

        <button
          type="submit"
          disabled={chargement}
          className="mt-4 w-full rounded-lg bg-ink-950 py-3 font-semibold text-parchment transition hover:bg-ink-800 disabled:opacity-60"
        >
          {chargement ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
