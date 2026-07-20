"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ChurchIcon, Users, UserPlus, Wallet, Menu } from "lucide-react";
import { useState } from "react";

const LIENS_PRINCIPAUX = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/culte/nouveau", label: "Culte", icon: ChurchIcon },
  { href: "/dashboard/membres", label: "Membres", icon: Users },
  { href: "/dashboard/visiteurs", label: "Visiteurs", icon: UserPlus },
  { href: "/dashboard/finances", label: "Finances", icon: Wallet },
];

export function BarreNavigationMobile() {
  const chemin = usePathname();
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-ink-950/10 bg-white/95 py-2 backdrop-blur sm:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      {LIENS_PRINCIPAUX.map(({ href, label, icon: Icon }) => {
        const actif = chemin === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center gap-1 px-2 text-[11px] ${
              actif ? "text-gold-600" : "text-ink-900/50"
            }`}
          >
            <Icon size={20} strokeWidth={actif ? 2.4 : 1.8} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function EnTeteDashboard({ titre }: { titre: string }) {
  const [menuOuvert, setMenuOuvert] = useState(false);
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-ink-950/10 bg-parchment/95 px-5 py-4 backdrop-blur">
      <h1 className="font-display text-xl text-ink-950">{titre}</h1>
      <button
        aria-label="Ouvrir le menu"
        onClick={() => setMenuOuvert((v) => !v)}
        className="rounded-lg p-2 hover:bg-ink-950/5 sm:hidden"
      >
        <Menu size={22} />
      </button>
      {menuOuvert && (
        <div className="absolute right-4 top-14 w-52 rounded-xl2 bg-white p-2 shadow-card sm:hidden">
          {LIENS_PRINCIPAUX.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="block rounded-lg px-3 py-2 text-sm text-ink-900 hover:bg-parchment"
              onClick={() => setMenuOuvert(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
