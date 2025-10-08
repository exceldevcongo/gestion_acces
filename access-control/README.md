# Contrôle d'accès par badges

## Démarrage local
1. Créer un projet Postgres Neon et copier l'URL de connexion (avec ).
2. Copier  vers  et définir .
3. Installer les dépendances:
   pnpm install
4. Générer le client Prisma:
   pnpm db:generate
5. Appliquer le schéma (en local, sans migrations):
   pnpm db:push
   # ou avec migrations:
   pnpm db:migrate -- --name init
6. (Optionnel) Seed des données de base (zones, règles, VIP):
   pnpm db:seed
7. Lancer le serveur de dev:
   pnpm dev

## Déploiement sur Vercel
- Définir , ,  dans les variables d'env.
- Vercel Analytics est déjà intégré.

## Profils
- VISITOR, STAFF, VIP, SECURITY_AGENT

## Endpoints
- POST  { badgeUid, zoneName } -> { granted }
- GET 
- GET 
