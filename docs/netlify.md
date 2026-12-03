# Passage de Vercel à Netlify

Vercel reste en ligne pendant les essais. Rien ne change côté Vercel tant que la bascule n'est pas faite.

## 1. Créer le site (à faire soi-même)

1. Créer un compte sur netlify.com, offre Free (usage commercial autorisé).
2. "Add new project" puis importer le dépôt GitHub `Nino-Corp/dysicut`.
3. Branche de production : `netlify-migration` le temps des essais. La commande de build et la version de Node sont lues dans `netlify.toml`.

La branche doit être la branche de production : les tâches planifiées ne tournent pas sur les aperçus.

## 2. Variables d'environnement

À recopier depuis Vercel (Settings > Environment Variables) vers Netlify, avant le premier build :

- `NEXT_PUBLIC_SITE_URL` : adresse finale (`https://xxx.netlify.app` ou le domaine)
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`, `RESEND_FROM`, `NOTIFY_EMAIL`
- `ADMIN_EMAIL`
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` (seulement si l'acompte est utilisé)
- `CRON_SECRET` : **ne pas la définir pendant les essais** (voir section 4)

## 3. Essais

Attention : la base Supabase est la même. Un rendez-vous de test est un vrai rendez-vous, à annuler ensuite.

- Accueil, feed Instagram (images et vidéos). Instagram peut répondre différemment à un autre hébergeur ; en cas d'échec la grille affiche le snapshot.
- Vidéos : Netlify coupe les réponses en continu au-delà de 20 Mo.
- Favicon, icône d'application et image de partage.
- Réservation complète : confirmation, email, lien d'annulation, fichier .ics.
- Admin : connexion, agenda, annulation, réglages.
- Mentions légales et confidentialité : l'hébergeur affiché doit être Netlify.

## 4. Bascule

Dans cet ordre :

1. Fusionner `netlify-migration` dans `main`, puis choisir `main` comme branche de production sur Netlify.
2. Mettre à jour `NEXT_PUBLIC_SITE_URL`.
3. Définir `CRON_SECRET` sur Netlify et redéployer. Au même moment, désactiver les crons côté Vercel (Settings > Cron Jobs), pour que les tâches ne tournent pas deux fois.
4. Vérifier dans Netlify (Logs > Functions) que `cron-reminders` et `cron-confirmations` sont listées comme planifiées, et les lancer une fois avec "Run now". Ce lancement agit sur les vrais rendez-vous.
5. Stripe, si utilisé : créer le webhook sur la nouvelle adresse (`/api/stripe/webhook`) et reporter le nouveau secret.
6. Mettre à jour le lien dans la bio Instagram. Les anciens liens d'annulation pointent vers Vercel : garder Vercel en ligne jusqu'au dernier rendez-vous pris avec l'ancienne adresse.
7. Repasser Vercel en Hobby ou supprimer le projet une fois tout vérifié.

## Limites de l'offre gratuite

Le compte utilisé est sur l'offre "Free Legacy" (relevé le 3 décembre 2026) : 100 Go de bande passante, 300 minutes de build et 1 000 000 d'appels Edge Functions par mois, un build à la fois, remise à zéro le premier du mois. Surveiller la consommation le premier mois (Billing > Usage).

Les nouveaux comptes sont sur une offre à crédits, avec des limites différentes.

## Commentaire ajouté par Netlify

L'offre gratuite insère un commentaire publicitaire dans le `<head>` des pages, ce qui provoque l'erreur React #418. L'Edge Function `netlify/edge-functions/strip-host-comment.ts` le retire. Après un changement d'offre ou une erreur dans la console, vérifier qu'elle est toujours utile et active.

## Badge "Powered by Netlify"

Il est affiché par défaut et recouvre le bouton "Prendre rdv" sur mobile. Le désactiver : Project configuration > General > Powered by Netlify badge > Configure, décocher puis Save.
