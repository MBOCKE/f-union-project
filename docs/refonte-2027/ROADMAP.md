# Refonte du site F-UNION 2027

## Objectif et règles de lecture

Faire évoluer le site de la communication du sommet 2026 vers un parcours fiable pour le cycle 2027 : informer, convertir (billetterie et contacts), faire connaître les rendez-vous et les intervenantes, puis documenter l'événement et ses résultats.

Ce document transforme le PPTX `F-UNION 2027 · Site web — La roadmap en une page` (version courte) en plan de travail. Il s'agit d'un cadrage, pas d'un état d'avancement : aucun chantier ci-dessous n'est marqué terminé sur la seule base du PPTX. Baseline de rédaction : **20 décembre 2026**. Vérifier le dépôt et les validations du comité avant chaque exécution.

### Choix directeurs

- Conserver Next.js App Router, TypeScript et les composants/features existants; éviter une refonte technique complète avant d'avoir établi les besoins réels.
- Garder les contenus à faible fréquence de changement dans les données typées du dépôt. Ne pas étendre Notion à un rôle de CMS sans décision de l'équipe éditoriale.
- Utiliser des services hébergés pour newsletter, formulaires et paiement lorsque le service et le responsable sont choisis; ne pas créer de stockage ou de paiement maison pour ce cycle.
- Un prix, une intervenante, un partenaire ou une statistique n'est publiable qu'après validation par son responsable.
- Tester les parcours sur mobile et de bout en bout. Un bouton d'achat ne doit jamais être activé avant validation des tarifs et d'un achat test.
- Le comité éditorial / Dircom valide les textes et la bascule. Conserver une trace explicite de cette validation.
- Statuts de suivi : **À cadrer**, **Prêt**, **En cours**, **Bloqué**, **Terminé**. « Terminé » exige une preuve correspondant au critère de sortie.

### Décisions confirmées par l'équipe (20 décembre 2026)

- Conserver pour le moment le logo et les slogans présents; leur remplacement viendra plus tard.
- Confirmer les dates du PPTX : Paris le 20 mars 2027, Coffee Talk le 13 mai et Summit à Douala les 14–15 mai.
- Retenir **400** comme chiffre provisoire de participation 2026, mais ne pas le publier comme chiffre validé avant vérification.
- Garder provisoirement les coordonnées déjà affichées; elles restent à vérifier.
- Remplacer les CTA d'achat par **« Être informée »** et ouvrir un formulaire newsletter distinct, réutilisant le routage Web3Forms existant.
- Le formulaire newsletter aura un sujet et des champs distincts des candidatures. Il informera explicitement les personnes que leurs coordonnées sont transmises à F-UNION via Web3Forms pour être recontactées au sujet de l'ouverture et des actualités 2027. Web3Forms ne constitue pas encore une liste newsletter ni un double opt-in; l'automatisation et le routage vers l'outil newsletter restent un chantier ultérieur. Faire valider le texte de collecte, la conservation et le traitement des données avant la mise en production.

## État initial constaté dans le dépôt (avant le jalon 1)

Le site comporte déjà une page d'accueil construite par sections, une navigation et un pied de page partagés, des pages intervenantes, programme des jours 2 et 3, recrutement, et espace presse alimenté en partie par Notion. Les principales zones de code sont `src/features/landing/`, `src/features/speakers/`, `src/features/programe/`, `src/features/recruitment/`, `src/features/communique/`, `src/core/components/` et `src/app/`.

Au cadrage du 20 décembre, l'interface et les textes source n'étaient pas uniformément alignés sur le cycle 2027 : la page d'accueil contenait des références 2026/Dakar, la navigation et le pied de page affichaient © 2026, le programme comprenait des données de démonstration/masquées, et la page presse réutilisait le hero de l'accueil. Le jalon 1 a depuis remplacé les CTA d'achat par le formulaire d'intérêt, retiré les anciens prix de l'accueil et basculé son titre, ses dates, ses métadonnées et le copyright vers 2027 (commit `0649b44`). Les pages programme restent des données locales typées; la presse et les PDFs sont liés à Notion. Ces observations guident les recommandations, mais ne remplacent pas un audit visuel et fonctionnel avant chaque tâche.

## Phasage recommandé

Les fenêtres ci-dessous reprennent l'intention du PPTX. Les dates passées ou incohérentes ne sont pas réputées exécutées.

| Phase | Fenêtre source | Objectif | Sortie de phase |
|---|---|---|---|
| 0 — Recalage | Immédiat | Confirmer propriétaires, dates, faits 2027, état des tâches déjà réalisées et arbitrages bloquants | Décisions écrites et backlog daté |
| 1 — Socle 2027 | 15–18 déc. (échéance passée; une autre page indique 7–12 déc.) | Accueil, tarifs 2026 retirés, presse fiable, chrome global et mesure | Aucun contenu 2026 trompeur; validation écrite |
| 2 — Contacts et offre | 21–23 déc. puis fin déc./début janv. | Newsletter, appel intervenantes, page partenaires, tarifs et parcours billetterie | Inscriptions/formulaires testés; dossier partenaires validé |
| 3 — Récit et ouverture | 28 déc.–6 janv. | Manifeste, archive 2026, billetterie prête, teaser Voices et décision d'ouverture | Go/no-go écrit; paiement test réussi |
| 4 — Conversion et mobilisation | Janv.–fév. | Vente, contenus éditoriaux, bénévoles, presse, programme v1, anglais | Parcours suivis, programme v1 validé |
| 5 — Programme et logistique | Mars–avril | Rendez-vous de Paris, programme final, ateliers, partenaires, infos pratiques et accréditations | Parcours complets testés; rapport de tests |
| 6 — Événement et après | Mai–oct. | Coffee Talk, couverture du Summit, remerciements, archives, bilan, préparation 2028 | Publications aux dates prévues; bilan remis |

### Incohérences à résoudre avant de dater le travail

1. La page synthèse place la phase 1 au 15–18 décembre; sa page détaillée indique 7–12 décembre. Au 20 décembre, ces fenêtres sont passées.
2. Les pages détaillées intitulent janvier/février, mars/avril et mai/juin toutes « Phase 4 ». Les distinguer comme phases 4, 5 et 6 dans le suivi.
3. La phase 2 est donnée comme 13–19 décembre dans son titre, mais comme 21–23 décembre dans plusieurs lignes.
4. Le lancement « phase 3 » a des lignes datées du 28–30 décembre ainsi que des tâches au 4 janvier; confirmer la date exacte du go/no-go.
5. L'événement parisien est daté du 20 mars; le Coffee Talk du 13 mai; le Summit des 14–15 mai 2027. Confirmer ces dates et la relation entre les rendez-vous et le programme web.

## Chantiers : option recommandée, plan et critères de sortie

| Chantier / surfaces | Option recommandée | Plan d'exécution | Terminé quand |
|---|---|---|---|
| **Pilotage et contenu source** | Un registre de décisions léger dans ce document, avec responsable et preuve; une validation écrite Dircom par lot éditorial | Nommer un propriétaire du site, sa disponibilité hebdomadaire, un valideur par contenu et une source canonique pour dates/chiffres/coordonnées. Classer chaque ligne du PPTX : fait, à faire, bloqué ou obsolète. | Backlog daté, propriétaires nommés, faits et validations traçables; pas de statut déduit du document seul. |
| **Identité 2027 et accueil** (`HeroSection`, sections landing) | Mise à jour éditoriale et visuelle ciblée de l'accueil existant plutôt qu'une reconstruction du site | Logo/identité 2027 validés; titre « F-UNION Africa Summit 2027 »; Douala, 14–15 mai 2027; CTA « Être informée de l'ouverture » relié à un formulaire approuvé. Réviser positionnement, vision 2035 et rendez-vous (Paris, Coffee Talk, Summit). | Aucun ancien lieu/date de sommet 2026 sur l'accueil; textes approuvés et CTA testé sur mobile. |
| **Billetterie et offres** (CTA navbar, OffersSection, provider externe) | Garder le paiement chez le prestataire de billetterie, actuellement lié comme service externe; pas d'encaissement maison | Faire approuver tarifs, types de pass, offres Early Bird, diaspora éventuelle, date d'ouverture, quotas d'ateliers et URLs. Vérifier redirections, paramètres UTM et confirmation de paiement. Cacher/désactiver les CTA d'achat tant que tarifs et achat test ne sont pas validés. | Achat test complet sur mobile; reçu/confirmation vérifié; liens et attribution testés; aucun tarif/pass 2026 affiché. |
| **Newsletter et capture de contacts** (accueil + pied de page) | Formulaire hébergé ou API du fournisseur choisi, avec consentement explicite et double confirmation si disponible; éviter une base de données maison | Choisir le fournisseur et le propriétaire des contacts; définir finalité, texte de consentement, durée/conservation, désinscription et destination. Ajouter un formulaire cohérent aux deux emplacements et tester le parcours de confirmation. | Inscription de test reçue et confirmée; consentement visible; désinscription vérifiée; aucune donnée réelle dans les logs/tests. |
| **Appel aux intervenantes** | Formulaire séparé de la newsletter, avec date de clôture et notification au responsable | Valider public visé, questions, consentement, clôture, pièces jointes autorisées et destinataire; créer une page/CTA; tester accusé de réception et notification; publier les fiches seulement après confirmation. | Soumission test et notification reçues; date visible; flux de revue/confirmation documenté. |
| **Partenaires 2027** | Page d'information courte et dossier PDF téléchargeable, avec contact partenariats; garder les montants/offres sous validation | Valider offres, chiffres, logos autorisés, contact et PDF; construire page « Devenir partenaire 2027 »; ajouter mentions pertinentes et liens UTM; contrôler le PDF téléchargé. | Texte/offres approuvés; PDF accessible et à jour; contact testé; liens traçables. |
| **Presse et chiffres 2026** (`/communique-presse`, Notion/PDF) | Stabiliser une source éditoriale canonique et éviter de réutiliser le hero accueil si cela rend la page presse ambiguë | Le chiffre 400 est provisoire et ne doit pas être publié comme chiffre officiel avant vérification. Vérifier le contenu Notion, téléchargement/aperçu PDF, nom du contact presse 2027 et accréditations. | Chiffre et contact approuvés et cohérents; page et PDF réellement accessibles; aucun bloc presse avec contenu 2026 non validé. |
| **Chrome global et mesure** (Navbar, Footer, layout) | Corriger les éléments partagés à la source, une fois, plutôt que répliquer les corrections page par page | Logo, © 2027, coordonnées/WhatsApp exacts, lien légal, contact, programme à lien unique et compte à rebours vers le 14 mai. Définir les événements analytiques avec consentement/configuration applicable; vérifier toutes les routes. | Informations identiques sur chaque page; liens valides, compte à rebours cohérent, analytics vérifiés dans un environnement autorisé. |
| **Manifeste « Ce que nous construisons »** | Commencer par une page de manifeste et un formulaire modéré; ne pas lancer de mur public sans règles opérationnelles | Valider texte, formulaire, modérateur, signalement/retrait, consentement de publication et durée de conservation. Tester une contribution interne et son circuit de validation. | Une contribution test suit le circuit de modération; aucune publication publique automatique; règles et responsable approuvés. |
| **Archives 2026 et redirections** | Archive statique légère avec images optimisées; ne republier que les photos dont les droits sont vérifiés | Identifier propriétaire/droits, sélectionner 40–60 images par jour selon disponibilité, ajouter textes alternatifs et légendes; inventorier anciennes URLs et définir redirections 301 utiles. | Droits documentés; galerie mobile testée; anciennes routes pertinentes redirigées sans 404; images optimisées. |
| **Intervenantes, programme et contenus** (`/speakers`, pages jour 2/3, blocs accueil) | Source de données typée unique par intervenante/session et rendu réutilisé; conserver les slugs/routes existants | Confirmer noms, rôles, bios, photos et droits avant publication. Réconcilier la liste des intervenantes avec les sessions; remplacer les placeholders/données non confirmées. Programme v1 à mi-février, final à mi-mars selon validation événementielle; ajouter un onglet par jour et PDF validé. | Aucune fiche non confirmée publiée; programme v1/final validé; PDF fidèle aux pages; liens de navigation et mobile testés. |
| **Voices, ambassadrices, bénévoles et anglais** | Déployer par lots éditoriaux réutilisant les gabarits actuels; ne pas inventer d'outil de gestion | Confirmer contenus et personnes; publier épisodes/capsules et ambassadrices après accord; créer modèle de recrutement bénévoles; traduire les pages requises avec relecture humaine. Définir délai de réponse presse de cinq jours ouvrés avec le responsable. | Pages et traductions relues; consentements recueillis; responsable et délai de réponse affichés/tenus. |
| **Rendez-vous et logistique** (Paris, Coffee Talk, infos pratiques, ateliers) | Pages autonomes à contenu essentiel et parcours de réservation explicite; Coffee Talk sans direct | Paris : date/lieu/inscription/anglais puis compte rendu. Ateliers : quotas, liste d'attente et rappel J-2 selon capacités réelles du prestataire. Mettre FAQ, accès, horaires, contacts et informations pratiques à jour. Coffee Talk sobre, sans éléments de livestream. | Inscription test réussie; quotas/attente/rappels testés de bout en bout; FAQ relue par événementiel; aucun élément de direct sur Coffee Talk. |
| **Live Summit, charge et après-événement** | Plan éditorial de publication et procédure de surveillance; pas de fonctionnalité live nouvelle sans besoin confirmé | Préparer bandeau « En direct », programme du jour et photos publiées le soir; responsable de surveillance/escalade; tester charge avant l'événement. Publier remerciements J+1, galerie/vidéo/chiffres/partenaires J+7, puis bilan/replays en juin; revue mensuelle jusqu'à octobre et bascule 2028. | Tests mobile et charge consignés; contacts d'escalade connus; livrables publiés aux dates convenues; bilan remis. |

## Décisions à obtenir avant les tâches dépendantes

| Décision attendue | Bloque | Responsable proposé selon le PPTX | Échéance source / statut |
|---|---|---|---|
| Qui gère le site et combien de jours par semaine ? | Toute la roadmap | À nommer (Gabriel est cité pour l'exécution) | 10 déc.; dépassée, à replanifier |
| Vérifier le chiffre de participation 2026 (400 est provisoire) | Accueil, presse, partenaires | Responsable stratégique | 9–11 déc.; à confirmer |
| Numéro téléphone/WhatsApp et mentions légales | Pied de page, presse | À confirmer | 12 déc.; à confirmer |
| Tarifs, offres Early Bird, fournisseur et paiement | Ouverture de billetterie | Billetterie | 19 déc.; bloquant si non validé |
| Droits et propriétaire des photos 2026 | Archive | Presse | 28 déc. |
| Quotas d'ateliers supportés par la billetterie | Ateliers de mars | Billetterie | 6 janv. |
| Nom du contact presse 2027 | Espace presse | Presse | 15 janv. |
| Outil newsletter, propriétaire des données, conservation et désinscription | Automatisation newsletter après collecte Web3Forms | Team Comm’ / responsable à nommer | À définir; pas nécessaire pour le formulaire temporaire, nécessaire avant toute campagne automatisée |
| Date/conditions de clôture et notification de l'appel intervenantes | Formulaire d'appel | Team Comm’ | À définir |
| Offres, chiffres, interlocuteur et PDF partenaires | Page partenaires | Partenariats | Avant publication |
| Modération, consentement et retrait de contribution au manifeste | Formulaire et éventuel mur public | Team Comm’ | Avant toute publication publique |

Les noms et échéances du tableau sont transcrits du PPTX et sont des **propositions à reconfirmer**, non des engagements déjà acceptés.

## Critères transverses de validation

- Le comité éditorial valide par écrit les textes, les noms, les dates, les prix et les chiffres.
- Tester à minima viewport mobile et bureau, liens/ancres, formulaires, navigation clavier et états d'erreur/confirmation.
- Toute route retirée ou remplacée fait l'objet d'une décision de redirection; vérifier les liens entrants avant de supprimer.
- Tester les APIs/intégrations dans un environnement configuré; un build local ne prouve pas qu'un envoi newsletter, un paiement ou un téléchargement externe fonctionne.
- N'ouvrir ni afficher un contenu, une personne ou une image avant confirmation et autorisation appropriées.
- Après chaque lot de code, exécuter le lint ciblé disponible (`npm run lint`) et, pour les changements transverses ou de routage, `npm run build`.

## Première tâche recommandée

**Tâche 1 — Socle 2027 et collecte d'intérêt.** Conserver logo/slogans et coordonnées actuels provisoirement; afficher les dates confirmées; supprimer les tarifs 2026; mettre le chiffre de participation en attente de vérification; remplacer les CTA d'achat par « Être informée » ouvrant un formulaire distinct relié au routage Web3Forms existant. Critère de sortie : aucun tarif 2026 ni achat non validé; formulaire accessible, consentement et destination clairement expliqués, envoi testé sans mélanger son sujet/champs avec les candidatures; revue mobile. Vérifier le chiffre avant toute publication.

**État : code livré dans `0649b44`, correction lint ciblée dans `476a92a`, dépendances compatibles mises à jour dans `23b6531`, mais jalon non déclaré terminé.** `npm run build` passe avec Next.js 16.5.3. Le lint global reste en échec sur 8 erreurs et 59 avertissements dans le dépôt, tandis que le nouveau composant newsletter passe le lint ciblé. L'audit laisse 4 avis élevés liés à Zod dans la chaîne @vercel/blob 2.x; le correctif proposé demanderait une mise à niveau majeure de Blob, non appliquée. Revue visuelle, soumission Web3Forms et validation du texte de collecte/conservation restent à faire avant mise en production. Le chiffre 400 reste provisoire et n'est pas affiché. Voir le [registre des commits et vérifications](./MILESTONE-COMMITS.md).

Les commits sont séparés par jalon et recensés dans [`MILESTONE-COMMITS.md`](./MILESTONE-COMMITS.md). Les jalons déjà échus ne sont pas antidatés : leur fenêtre doit être replanifiée avant le push.

## Intégration du cahier des charges — état constaté le 21 décembre 2026

Le cahier complet est transcrit dans [`CAHIER-DES-CHARGES.md`](./CAHIER-DES-CHARGES.md), avec les 11 chantiers, les exigences transverses, les propositions graphiques, les critères de recette et les informations qui manquent. La skill refonte et la skill de passation imposent désormais sa lecture et distinguent clairement les propositions des décisions approuvées.

Première mise en œuvre vérifiée dans le dépôt :

- Accueil : CTA d'intérêt conservé, compte à rebours calé sur minuit à Douala (UTC+1), rendez-vous affichés aux dates confirmées, et chiffres/activités/intervenantes non validés retirés de la présentation 2027. Les pages programme affichent un état d'attente jusqu'à validation du contenu.
- Chrome et contenus : description SEO de l'accueil, métadonnées des routes principales, CTA de pied de page et variantes de boutons cohérents avec la palette **provisoire**. Les trois variantes du logo 2027 reçues (couleur/blanc/noir) sont rangées sous `src/core/assets/brand/`; le header et le footer utilisent la version adaptée au contraste. Les logos partenaires 2026 sont conservés dans la source mais ne doivent pas être rendus sur l'accueil 2027 avant la future archive.
- Presse : page dédiée en français, état indisponible clair, plus de propositions de partenariat média non confirmées. La dernière génération a reçu une réponse Notion 401 `API token is invalid`; le jeton doit être réparé par l'équipe, sans le transmettre dans le dépôt ou le chat.
- Formulaire d'intérêt : champs profil facultatif et consentement présents; parcours testé dans le navigateur sans envoyer de données à Web3Forms. Le formulaire s'arrête explicitement avec « Le formulaire n'est pas disponible » car `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` n'est pas disponible dans l'environnement de l'application testé.

Vérifications au 21 décembre : `npm run build` passe; ESLint ciblé sur les fichiers concernés ne relève **aucune erreur** (27 avertissements, dont images non optimisées et variables inutilisées). La page d'accueil et le message presse ont été vérifiés dans le navigateur. Cela ne valide ni les intégrations externes ni le contenu soumis à approbation. Le formulaire exige encore un test intercepté après configuration de sa clé; aucun envoi réel n'a été effectué.

**Bloqueurs avant publication :** confirmer la palette par la Direction artistique; corriger `NOTION_TOKEN` et confirmer les accès à la page Notion; configurer `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`; valider le texte de consentement et les obligations de confidentialité; choisir le fournisseur newsletter/double opt-in; confirmer les intervenantes, programme, droits des images/logos, offres partenaires et coordonnées. Les tarifs et achats restent désactivés. Le chiffre 400 n'est pas affiché comme chiffre confirmé.

## Sources et limites

- Source de cadrage : PPTX court fourni par l'équipe, « F-UNION 2027 · SITE WEB — La roadmap en une page », 8 diapositives.
- Sources complémentaires : cahier des charges fourni par l'équipe (16 diapositives); état de code vérifié le 21 décembre 2026.
- Ce document ne remplace ni les textes validés, ni le planning détaillé, ni les décisions de conformité, ni les tests des services externes.

## Arbitrages UI et contenus en attente

- Les rendez-vous 2027 sont les cartes principales du programme : Paris le 20 mars, Coffee Talk le 13 mai, Summit à Douala les 14–15 mai. Le compte à rebours affiche jours, heures, minutes et secondes jusqu'à minuit à Douala (UTC+1), sans inventer une heure de début distincte.
- Les photos de cartes réutilisées proviennent de l'édition 2026; la mention d'archive est conservée pour les lecteurs d'écran et dans le code, mais n'est pas affichée visuellement à la demande de l'équipe. Les copies et horaires 2026 ne doivent pas être présentés comme des faits 2027.
- Les photos de la section « Pourquoi participer ? » sont restaurées sur `staging` à la demande de l'équipe. Leur provenance, leurs droits et leurs crédits restent à confirmer avant toute publication de production.
- Le compte à rebours utilise des deux-points entre les unités, sans cartes encadrées. La CTA de la navbar suit le secondaire du cahier des charges (fond blanc, bordure et texte roses) et passe au primaire rose au survol.
- Les tarifs restent en attente : ne pas afficher la section d'offres ni le résumé « tarifs bientôt » sur l'accueil, et ne pas activer d'achat.
- Masquer la section intervenantes et les logos partenaires 2026 de l'accueil, ainsi que les liens de navigation vers les contenus détaillés non validés. Les routes `/speakers`, `/programme/jour2` et `/programme/jour3` restent accessibles avec un message neutre temporaire plutôt qu'un 404.
- Le contenu détaillé des anciennes éditions reste conservé dans les sources de programme et d'intervenantes existantes et dans l'historique Git; ne pas le supprimer ni le rendre dans les pages 2027. Les droits des textes, photos et logos ainsi que les anciennes routes devront être inventoriés avant la future section « Éditions précédentes ».
- Restaurer sur l'accueil les bénéfices bénévoles déjà partagés par les données de recrutement, mais indiquer que la campagne est close depuis le 31 octobre 2026. Ne pas annoncer de nouveaux postes sans date et statut confirmés.
