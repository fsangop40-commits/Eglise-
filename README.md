# ÉGLISE+

Plateforme PWA mobile-first de gestion d'église (cultes, présences, finances, membres, visiteurs, sermons, statistiques).

## Stack technique
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (identité : bleu nuit `#0B1220` + or liturgique `#D9B65C`)
- Supabase (Postgres + Auth + Storage), avec Row Level Security multi-église
- `next-pwa` pour l'installation sur téléphone et le mode hors-ligne
- Recharts pour les statistiques

## Démarrage local
```bash
npm install
cp .env.local.example .env.local   # renseigner vos clés Supabase
npm run dev
```

## Base de données
1. Créer un projet sur https://supabase.com
2. Ouvrir l'éditeur SQL et exécuter `src/lib/supabase/schema.sql`
3. Créer une ligne dans `churches`, puis un utilisateur via Supabase Auth,
   puis une ligne `profiles` liée (role: administrateur / secretaire / pasteur)
4. Régénérer les types : `npx supabase gen types typescript --project-id <id> > src/lib/supabase/types.ts`

## Ce qui est livré dans cette première étape (Phase 1)
- Architecture du projet et schéma de base de données complet (9 tables + RLS par rôle)
- Identité visuelle ÉGLISE+ (typographie, couleurs, composants)
- Écran d'accueil avec verset du jour
- Authentification (page de connexion Supabase)
- Tableau de bord avec cartes statistiques + graphique d'évolution
- Formulaire complet "Nouveau culte" (infos, présences avec totaux automatiques, finances)
- Page Membres avec recherche en temps réel
- Navigation mobile-first (barre inférieure + menu)
- Configuration PWA (manifest, installable, mode hors-ligne de base)

## Prochaines étapes (Phase 2 et suivantes)
- Pages Visiteurs, Finances (vue dédiée), Sermons, Archives, Rapports, Statistiques avancées
- Middleware de protection des routes par rôle (administrateur / secrétaire / pasteur)
- Export Excel / PDF / CSV des cultes et rapports
- Synchronisation hors-ligne avancée (file d'attente IndexedDB)
- Système de sauvegarde et restauration
- Notifications (culte à venir, rapports incomplets)
- Page Paramètres (logo, nom d'église, thème, langue)
