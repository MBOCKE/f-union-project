# Registre des commits et jalons — F-UNION 2027

## Règle de livraison

Chaque action livrable est isolée dans son propre commit, sans mélange de travaux d'autres jalons. Les commits restent dans l'ordre et ne sont ni squashés ni amendés. Pour ne publier qu'un jalon, pousser son SHA explicite; pousser un commit ultérieur inclura aussi ses prédécesseurs. Les jalons dont les dates sont passées ou ambiguës doivent être replanifiés par l'équipe avant publication. Aucun commit futur n'est créé ou daté à l'avance.

Les titres ci-dessous sont des propositions. Après chaque commit, ajouter son SHA réel et la preuve de validation. Les fichiers de ce registre ne prétendent pas qu'un jalon est terminé.

## Jalons du PPTX et commits prévus

| Jal. | Fenêtre du PPTX | Périmètre du commit | Titre de commit proposé | Statut / SHA |
|---|---|---|---|---|
| 0 — Cadrage | Immédiat | Roadmap, décisions confirmées, skill de passation et registre des commits | `docs: cadrer la refonte du site F-UNION 2027` | Commit `262b2fe`; dates et propriétaires à reconfirmer |
| 1 — Socle 2027 | 15–18 déc. (la page détaillée indique 7–12 déc.; dates échues) | Accueil et chrome 2027, suppression des tarifs 2026, CTA « Être informée » et formulaire Web3Forms distinct | `feat(site): aligner l'accueil sur l'édition 2027` | Commit `0649b44`; lint/build, revue visuelle et envoi réel à valider avant publication |
| 2 — Contacts et offre | 21–23 déc.; page partenaires fin déc.; Early Birds début janv. | Newsletter/outillage décidé, appel intervenantes, page partenaires et prérequis billetterie | `feat(site): ajouter les parcours de contacts 2027` | À cadrer; date à confirmer |
| 3 — Récit et ouverture | 28 déc.–6 janv. | Manifeste modéré, archive 2026, billetterie prête, Voices/ambassadrices et go/no-go | `feat(site): préparer l'ouverture du Summit 2027` | À cadrer; date à confirmer |
| 4 — Conversion et mobilisation | Janv.–fév. | Billetterie validée, bénévoles, presse/accréditations, Voices, programme v1 et anglais | `feat(site): lancer les parcours de conversion 2027` | À cadrer; dates à confirmer |
| 5 — Programme et logistique | Mars–avril | Paris, programme final, ateliers, partenaires, infos pratiques, FAQ et tests | `feat(site): publier le programme et les infos pratiques 2027` | À cadrer; dates à confirmer |
| 6 — Événement et après | Mai–oct. | Coffee Talk sans direct, Summit live, remerciements, galerie, bilan et bascule 2028 | `feat(site): couvrir le Summit 2027 et publier le bilan` | À cadrer; dates à confirmer |

## Historique réel

| SHA | Jalon | Sujet | Vérification | Publication |
|---|---|---|---|---|
| `262b2fe` | 0 | Cadrage refonte, roadmap, skills et règles de commits | `git diff --cached --check`; liens relatifs vérifiés | Non poussé |
| `0649b44` | 1 | Alignement accueil/chrome 2027 et formulaire Web3Forms d'intérêt | Vérifications textuelles et `git diff --check` OK; lint/build indisponibles (Node/npm absent); navigateur local refusé, formulaire non soumis | Non poussé; validations requises avant mise en production |
