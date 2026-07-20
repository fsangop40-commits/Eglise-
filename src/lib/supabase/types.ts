// Types minimalistes pour démarrer. À remplacer par :
// npx supabase gen types typescript --project-id <id> > src/lib/supabase/types.ts

export type Role = "administrateur" | "secretaire" | "pasteur";

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
  church_id: string;
  photo_url: string | null;
  created_at: string;
}

export interface Culte {
  id: string;
  church_id: string;
  date: string;
  titre: string;
  theme: string | null;
  verset: string | null;
  predicateur: string | null;
  moderateur: string | null;
  priere_ouverture: string | null;
  priere_fermeture: string | null;
  statut: "brouillon" | "archive";
  created_at: string;
}

export interface Presence {
  id: string;
  culte_id: string;
  hommes: number;
  femmes: number;
  jeunes_hommes: number;
  jeunes_femmes: number;
  garcons: number;
  filles: number;
  visiteurs_hommes: number;
  visiteurs_femmes: number;
}

export interface Finance {
  id: string;
  culte_id: string;
  offrande: number;
  dime: number;
  offrande_action_grace: number;
  offrande_speciale: number;
  autres: number;
}

export interface Membre {
  id: string;
  church_id: string;
  nom_complet: string;
  genre: "M" | "F";
  date_naissance: string | null;
  telephone: string | null;
  adresse: string | null;
  ministere: string | null;
  baptise: boolean;
  date_adhesion: string | null;
  photo_url: string | null;
  notes: string | null;
}

export interface Visiteur {
  id: string;
  church_id: string;
  nom_complet: string;
  genre: "M" | "F";
  telephone: string | null;
  adresse: string | null;
  invite_par: string | null;
  premiere_visite: boolean;
  commentaires: string | null;
  demandes_priere: string | null;
  created_at: string;
}

// Ce type "Database" imite le format attendu par supabase-js;
// à remplacer par le vrai type généré une fois le schéma déployé.
export type Database = any;
