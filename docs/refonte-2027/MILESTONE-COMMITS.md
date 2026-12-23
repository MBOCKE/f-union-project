# Registre des commits et jalons — F-UNION 2027

## Règle de livraison

Chaque action livrable est isolée dans son propre commit, sans mélange de travaux d'autres jalons. Les commits restent dans l'ordre et ne sont ni squashés ni amendés. Pour ne publier qu'un jalon, pousser son SHA explicite; pousser un commit ultérieur inclura aussi ses prédécesseurs. Les jalons dont les dates sont passées ou ambiguës doivent être replanifiés par l'équipe avant publication. Aucun commit futur n'est créé ou daté à l'avance.

Les titres ci-dessous sont des propositions. Après chaque commit, ajouter son SHA réel et la preuve de validation. Les fichiers de ce registre ne prétendent pas qu'un jalon est terminé.

## Jalons du PPTX et commits prévus

| Jal. | Fenêtre du PPTX | Périmètre du commit | Titre de commit proposé | Statut / SHA |
|---|---|---|---|---|
| 0 — Cadrage | Immédiat | Roadmap, décisions confirmées, skill de passation et registre des commits | `docs: cadrer la refonte du site F-UNION 2027` | Commit `262b2fe`; dates et propriétaires à reconfirmer |
| 1 — Socle 2027 | 15–18 déc. (la page détaillée indique 7–12 déc.; dates échues) | Accueil et chrome 2027, suppression des tarifs 2026, CTA « Être informée » et formulaire Web3Forms distinct | `feat(site): aligner l'accueil sur l'édition 2027` | Commit `0649b44`; build OK après mise à jour Next.js; lint global a des erreurs restantes |
| 2 — Contacts et offre | 21–23 déc.; page partenaires fin déc.; Early Birds début janv. | Newsletter/outillage décidé, appel intervenantes, page partenaires et prérequis billetterie | `feat(site): ajouter les parcours de contacts 2027` | À cadrer; date à confirmer |
| 3 — Récit et ouverture | 28 déc.–6 janv. | Manifeste modéré, archive 2026, billetterie prête, Voices/ambassadrices et go/no-go | `feat(site): préparer l'ouverture du Summit 2027` | À cadrer; date à confirmer |
| 4 — Conversion et mobilisation | Janv.–fév. | Billetterie validée, bénévoles, presse/accréditations, Voices, programme v1 et anglais | `feat(site): lancer les parcours de conversion 2027` | À cadrer; dates à confirmer |
| 5 — Programme et logistique | Mars–avril | Paris, programme final, ateliers, partenaires, infos pratiques, FAQ et tests | `feat(site): publier le programme et les infos pratiques 2027` | À cadrer; dates à confirmer |
| 6 — Événement et après | Mai–oct. | Coffee Talk sans direct, Summit live, remerciements, galerie, bilan et bascule 2028 | `feat(site): couvrir le Summit 2027 et publier le bilan` | À cadrer; dates à confirmer |

## Historique réel

| SHA | Jalon | Sujet | Vérification | Publication |
|---|---|---|---|---|
| `262b2fe` | 0 | Cadrage refonte, roadmap, skills et règles de commits | `git diff --cached --check`; liens relatifs vérifiés | Non poussé |
| `0649b44` | 1 | Alignement accueil/chrome 2027 et formulaire Web3Forms d'intérêt | Build OK après mise à jour Next.js; lint global échoue sur des erreurs du dépôt; revue visuelle et soumission Web3Forms non réalisées | Non poussé; validations requises avant mise en production |
| `476a92a` | 1 — correction qualité | Échapper les apostrophes de la copie du formulaire newsletter | ESLint ciblé sur `NewsletterSignupButton.tsx` réussi | Non poussé |
| `23b6531` | Transversal — sécurité dépendances | Mises à jour non majeures du lockfile (Next.js 16.5.3, @vercel/blob 2.9.0, transitive deps) | Build OK; audit réduit aux avis élevés sur zod dans l'arbre Blob 2.x; lint complet reste à corriger | Non poussé |

### Travail du 21 décembre 2026 — commits de la branche `staging`

Les livrables ci-dessous ont été committés séparément et publiés sur `origin/staging`; `main` n'est pas modifiée par ce chantier. Le commit de suivi du registre est `87b064f`.

| Jalon proposé | Périmètre | Vérification locale | État |
|---|---|---|---|
| 0 — Cahier et passation | Cahier des charges, roadmap, skills et cartographie du dépôt | `git diff --cached --check` | Commit `bc231a8` |
| 1 — Accueil et collecte d'intérêt | Compte à rebours, rendez-vous validés, retrait des chiffres/promesses non confirmés, CTA et champs du formulaire, métadonnées, composants et intégration des logos 2027 | `npm run build`; ESLint ciblé : 0 erreur, 24 avertissements; revue navigateur bureau/mobile et contraste des logos; aucun envoi réel | Commit `86be0f7`; clé Web3Forms manquante dans l'environnement testé |
| Presse | Page dédiée et état Notion indisponible en français; retrait des offres média non confirmées | Inclus dans `npm run build`; revue navigateur; Notion retourne 401 `API token is invalid` | Commit `e980248`; jeton Notion à corriger par l'équipe |
| Accueil responsive et masquage temporaire | Boutons et formulaire adaptés aux petits écrans, compte à rebours jusqu'aux secondes, cartes programme interactives, bénéfices bénévoles restaurés, sections/routes non prêtes masquées; photos non vérifiées retirées de « Pourquoi participer ? » | `npm run build`; ESLint ciblé : 0 erreur, 15 avertissements; `git diff --check`; routes `/`, `/speakers`, `/programme/jour2` et `/programme/jour3` répondent 200. Revue visuelle multi-viewport non réalisée (automatisation navigateur indisponible); Notion renvoie 401 au build. | Commit `7ef9200`, publié sur `origin/staging`; `main` inchangée |

### Ajustements UI du 23 décembre 2026 — branche `staging`

| Périmètre | Vérification locale | État |
|---|---|---|
| Variante secondaire de la navbar avec survol primaire; compte à rebours séparé par deux-points; étiquettes d'archive conservées dans le code mais masquées visuellement; photos de « Pourquoi participer ? » restaurées sur staging | `npm run build`; ESLint ciblé : 0 erreur, 13 avertissements; `git diff --check`; contrôle navigateur Playwright à 1440 px et 375 px, zéro débordement horizontal, quatre images chargées, modal mobile défilable; styles de survol vérifiés. Notion renvoie toujours 401 au build. | Commit `ef5faf3`, publié sur `origin/staging`; droits, provenance et crédits photo restent à confirmer avant production. |
| CTA « Être informée » réduit sur mobile sans retour à la ligne; carte d'Afrique en points ajoutée au bandeau du programme | `npm run build`; ESLint ciblé : 0 erreur, 3 avertissements `<img>` dans `ProgrammeSection`; `git diff --check`; contrôle Playwright à 375 px : CTA 269 × 48 px sur une ligne, carte chargée à 30 % d'opacité, aucune largeur horizontale supplémentaire. Notion renvoie toujours 401 au build. | Commit `87a49f3` sur `staging`. |
| Grille « Rendez-vous 2027 » passée sur une colonne sous 375 px pour supprimer le débordement horizontal à 320 px | `npm run build`; ESLint ciblé : 0 erreur, 3 avertissements `<img>` dans `ProgrammeSection`; `git diff --check`; contrôle Playwright à 320 px et 375 px : largeur de page égale à la zone visible, grille respectivement sur une et deux colonnes, CTA 269 × 48 px sur une ligne. Notion renvoie toujours 401 au build. | Commit `3b7d45b` sur `staging`. |
| Indication « Cliquez ou appuyez pour revenir » masquée à partir du breakpoint desktop, conservée aux formats tactile | `npm run build`; ESLint ciblé : 0 erreur, 3 avertissements `<img>` dans `ProgrammeSection`; `git diff --check`; contrôle Playwright : indication affichée à 375 px et 768 px, masquée à 1440 px. Notion renvoie toujours 401 au build. | Commit `18df103` sur `staging`. |
| CTA « Être informée de l’ouverture » ajoutée au dos des cartes rendez-vous; formulaire rendu hors du contexte 3D des cartes | `npm run build`; ESLint ciblé : 0 erreur, 3 avertissements `<img>` dans `ProgrammeSection`; `git diff --check`; Playwright à 320 px : CTA 219 × 44 px sur une ligne; ouverture du formulaire depuis la carte mobile et la carte desktop, dialogue portail dans la fenêtre et focus restitué. Le formulaire reste une demande d'intérêt via Web3Forms, pas une inscription à une liste newsletter automatisée; Notion renvoie toujours 401 au build. | Commit `a61ef4f` sur `staging`. |
| Texte « Cliquez ou appuyez pour revenir » retiré; CTA d'intérêt repositionnée en bas et centrée, contrôle de retournement conservé | `npm run build`; ESLint ciblé : 0 erreur, 3 avertissements `<img>` dans `ProgrammeSection`; `git diff --check`; Playwright à 320 px et 1440 px : CTA centrée, collée en bas du contenu, sans texte d'instruction; contrôle transparent permet toujours le retour à la face avant. Notion renvoie toujours 401 au build. | Commit `7c80d1e` sur `staging`. |

### Contrôles de dépendances après installation (20 décembre 2026)

- `npm install` n'a pas modifié `package.json` ou `package-lock.json`; il a installé les versions lockées et signalé 15 vulnérabilités (1 critique, 5 hautes, 9 modérées).
- `npm audit --omit=dev` indiquait initialement 8 vulnérabilités dans l'arbre de production (1 critique, 5 hautes, 2 modérées), dont Next.js 16.4.1 et `cross-spawn`; les avis sont à évaluer avec leurs chemins d'usage, pas à traiter comme preuve d'exploitation du site.
- `npm audit fix --dry-run` propose des mises à jour compatibles avec les plages actuelles, dont Next.js 16.5.3 et @vercel/blob 2.9.0. Cela ne corrige pas le problème `zod` via @vercel/blob 2.x; npm propose pour celui-ci @vercel/blob 3.0.0 (changement majeur), à traiter séparément après vérification de compatibilité.
- Après accord explicite, `npm audit fix` (sans `--force`) a mis à jour le lockfile uniquement : Next.js 16.4.1 → 16.5.3, @vercel/blob 2.8.2 → 2.9.0, ainsi que les dépendances transitives compatibles. L'audit ne signale plus l'alerte critique ni les avis Next.js/undici/cross-spawn; il reste **4 avis élevés** dus à Zod (<4.6.6) dans la chaîne `@vercel/blob` 2.x. Leur correctif npm exigerait @vercel/blob 3.0.0 (majeur), non appliqué.
- Décision équipe : différer l'examen/migration majeure vers @vercel/blob 3.x. Ne pas utiliser `npm audit fix --force`; rouvrir ce point dans une action dédiée avec revue de compatibilité du parcours d'upload.
- `npm run build` passe après la mise à jour. Il signale `Missing NOTION_PAGE_ID` pendant la génération presse; la génération aboutit, mais la configuration Notion reste à faire/valider pour cette fonctionnalité.
- `npm run lint` reste en échec sur 8 erreurs et 59 avertissements dans le dépôt. Le nouveau composant newsletter passe `npm exec eslint -- src/features/newsletter/components/NewsletterSignupButton.tsx`.
