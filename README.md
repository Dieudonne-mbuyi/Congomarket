# Congomarket — React + Vite + Supabase

## Résumé
Projet frontend React + Vite connecté à Supabase (Auth, Firestore-like Postgres, Storage, Edge Functions).
Inclut RLS (Row Level Security) et Edge Functions pour actions privilégiées (création d'annonce, vérification de quota, paiements).

## Avant de commencer
1. Copier .env.example → .env.local et remplir :
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY

2. Installer :
   ```bash
   npm install
   npm run dev
---

