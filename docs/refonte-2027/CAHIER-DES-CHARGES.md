# Cahier des charges du site — F-UNION 2027

## Source et statut

Transcription opérationnelle du document fourni par l'équipe : **« F-UNION 2027 — Cahier des charges du site web »**, version courte en 16 diapositives, décembre 2026 → octobre 2027. À lire avec la [roadmap](./ROADMAP.md) et le [registre des jalons/commits](./MILESTONE-COMMITS.md).

Ce cahier précise la demande fonctionnelle et graphique. Les textes sont proposés et restent à valider par la Communication / comité éditorial. Les dates, personnes, valeurs et outils entre crochets dans la source sont des informations manquantes. La palette est une **proposition à faire confirmer par la Direction artistique**. Aucun jalon n'est réputé terminé simplement parce qu'une partie du code existe.

## Référence visuelle proposée

| Jeton | Proposition | Usage |
|---|---|---|
| `--fu-navy` | `#0F1535` | fonds sombres, titres, actions institutionnelles |
| `--fu-purple` | `#4B1D7A` | accent institutionnel, survol sombre |
| `--fu-pink` | `#E6007E` | action principale, liens et mises en avant |
| `--fu-pink-hover` | `#C4006B` | survol du bouton primaire |
| `--fu-blue` | `#2E7BFF` | liens, anneau de focus |
| `--fu-page` | `#F6F3FA` | fond de page |
| `--fu-disabled-bg` | `#D9D5E3` | action désactivée |
| `--fu-disabled-text` | `#8C86A0` | libellé désactivé |

### Composants d'action

- **Primaire** : une action dominante par écran; rose, texte blanc, 16 px gras, hauteur 48 px, rayon plein, padding horizontal 28 px, survol `#C4006B`, focus visible de 3 px `#2E7BFF`.
- **Secondaire** : fond blanc, bordure de 2 px `#E6007E`, texte rose; survol `#FDE6F2`.
- **Institutionnel sombre** : `#0F1535`, texte blanc, survol `#4B1D7A`.
- **Désactivé/épuisé** : fond `#D9D5E3`, texte `#8C86A0`, non cliquable; afficher à côté la raison.
- Zone cliquable minimale de 44 px sur mobile; contraste cible 4,5:1; libellé explicite avec verbe d'action; pas deux primaires côte à côte.
- Police : charte F-UNION existante; au plus deux familles.

**Application :** ces valeurs ne deviennent pas une identité graphique approuvée avant validation de la DA. Les composants partagés doivent centraliser les variantes; les usages existants doivent être migrés progressivement et vérifiés visuellement, sans recolorer toutes les pages en bloc.

## Chantiers fonctionnels et recette

### 1 — Bascule 2027 : accueil, identité et pied de page

- Trois variantes du logo 2027 (couleur, blanc, noir) ont été fournies et rangées dans `src/core/assets/brand/`. Le header utilise la version couleur sur fond clair et la version blanche sur fond sombre; le footer utilise la version blanche. Vérifier la validation finale de l'identité, le favicon et l'image de partage avant publication.
- Afficher le titre officiel, Douala · 14–15 mai 2027; préserver provisoirement le logo/slogan existants selon la décision d'équipe.
- CTA avant billetterie : **« Être informée de l’ouverture »**, vers le formulaire d'intérêt.
- Pied de page : © 2027, mentions légales, confidentialité, coordonnées vérifiées.
- Métadonnées propres à chaque page; description proposée : « Le rendez-vous des femmes qui bâtissent l’Afrique de demain. Douala, 14–15 mai 2027. »
- Ajouter « Revoir l’édition 2026 » vers l'archive lorsqu'elle existe.
- Recette : contenu 2026 seulement dans les pages d'archive; logo cohérent quand les assets sont disponibles.

### 2 — Nettoyage des contenus de vente et programme 2026

- Retirer les anciens pass/prix (5 000 / 15 000 / 35 000 FCFA) de l'accueil; garder les cartes comme gabarit pour les offres 2027 et indiquer « Tarifs 2027 : à venir ».
- Rediriger/désactiver l'achat tant que l'offre 2027 n'est pas validée et l'achat test n'a pas réussi.
- Retirer le formulaire atelier 2026; texte proposé « Les inscriptions aux ateliers rouvriront en mars 2027. »
- Réparer la page presse ou afficher un dossier réellement disponible; texte proposé « Dossier de presse 2027 : bientôt disponible. »
- N'afficher qu'un chiffre de participation 2026 validé et cohérent; titre proposé « L’édition 2026 en chiffres ».
- Recette : aucune offre 2026 en vente, dossier presse ouvrable, chiffre canonique vérifié.

### 3 — Newsletter et compte à rebours

- Bloc d'inscription en haut de l'accueil et au pied de page.
- Champs : e-mail obligatoire, prénom facultatif, profil parmi dirigeante, entrepreneure/professionnelle, diaspora, étudiante/jeune talent, partenaire, média.
- Consentement non précoché; double confirmation par e-mail; page de remerciement et confirmation d'inscription distinctes.
- Fournisseur à choisir; enregistrer le profil pour segmenter, notamment la diaspora. Web3Forms seul envoie actuellement une notification et ne remplit pas ce besoin.
- Compte à rebours au 14 mai 2027, minuit heure de Douala (UTC+1); afficher « En direct » pendant l'événement; mesurer « inscription newsletter ».
- Recette : test reçu dans la bonne liste avec segment, confirmation double vérifiée, compte à rebours/heure contrôlés.

### 4 — Appel aux intervenantes et profils 2027

- Bandeau et bouton « Proposer une intervention » au début de la page intervenantes.
- Formulaire : nom, fonction/organisation, e-mail, pays, thème, format (panel/masterclass/atelier/témoignage), résumé ≤600 caractères, bio ≤400, photo JPG/PNG ≤5 Mo, liens LinkedIn/site, consentement.
- Date de clôture affichée puis fermeture automatique; confirmation candidate et notification équipe programme.
- Regrouper les profils historiques sous « Elles ont pris la parole en 2026 »; compléter ou retirer ceux sans bio ou avec intitulé générique.
- Préparer à partir de janvier le gabarit « intervenante 2027 annoncée ».
- Recette : envoi test reçu par les deux destinations; fiches historiques regroupées.

### 5 — Archives 2026 et galerie

- Menu secondaire « Édition 2026 » avec programme, galerie, communiqués et intervenantes.
- 40–60 images par jour/moment selon disponibilité et droits; vignettes WebP ≤200 Ko, lazy loading, légende/crédit, texte alternatif; grille 3 colonnes bureau/2 mobile, ouverture grand format.
- Ne publier que les images dont les droits sont confirmés; ajouter un bandeau « Édition passée » vers 2027.
- Inventorier et rediriger en 301 les URLs historiques pertinentes.
- Recette : pas de 404 sur routes inventoriées; galerie mobile testée et chargement cible <3 s.

### 6 — Partenaires 2027

- Renommer la rangée de logos « Ils nous ont fait confiance en 2026 »; CTA « Devenir partenaire 2027 » sous les logos et dans le menu.
- Page dédiée : accroche, chiffre 2026 validé, offres/contreparties approuvées, photos dont les droits sont acquis, contact commercial, dossier PDF téléchargeable.
- Formulaire : organisation, nom, fonction, e-mail, téléphone, besoin; notification au service Partenariats.
- Préparer une version anglaise entre décembre et février; confirmer le média principal (Season Media est une piste, pas une validation).
- Recette : PDF ouvre, formulaire test notifie Partenariats, page mobile et anglais relus.

### 7 — Billetterie et Early Birds

- Blocage absolu : ne rien publier avant approbation par Cynthia/équipe billetterie des offres, prix, dates et URLs de paiement.
- Prévente prête au 4 janvier : URL dédiée aux contacts existants, `noindex`, lien de paiement dédié, échéance affichée.
- À l'ouverture : restaurer les pass 2027 et page billetterie; offre diaspora uniquement si validée.
- FAQ accès/paiement/remboursement/facture; UTM à chaque CTA et source dédiée pour les ambassadrices.
- Achat de bout en bout testé sur mobile avant publication; état épuisé explicitement non cliquable.
- Recette : achat test réussi, page privée absente des moteurs, attribution UTM conservée.

### 8 — Manifeste « Ce que nous construisons »

- Page « Je construis… » : prénom, fonction, pays, phrase ≤140 caractères, média facultatif et consentement explicite de publication.
- Contributions jamais publiées automatiquement; validation Communication avant mur public, filtre par pays, partage LinkedIn et export tableur.
- Définir modération, signalement/retrait, conservation et administrateur avant d'accepter des données.
- Recette : soumission test invisible avant validation; contribution publiée seulement après décision; export complet.

### 9 — Bénévoles et espace presse

- Bénévoles : réutiliser `/recrutement`; recueillir nom, e-mail, téléphone, ville, disponibilités 13–15 mai, missions et langues.
- Presse : contact nommé et WhatsApp validé, kit média (logos 2027, photos HD autorisées, dossier 2027), archives 2026 et retombées.
- Accréditation : média, identité/fonction, carte de presse, couverture, jours 14/15; clôture 29 avril (J-15) et réponse sous 5 jours; export pour accueil.
- Recette : confirmations test pour les deux parcours; accréditation fermée à la date.

### 10 — Programme, ateliers, Paris et Coffee Talk

- Un lien « Programme 2027 », onglets Jour 1 · 14 mai / Jour 2 · 15 mai; V1 en février, final mi-mars, PDF en avril.
- Ateliers : fiche, places limitées, rattachement au billet/pass, attente automatique, confirmation, rappel J-2, export par atelier; choix d'outil selon capacités billetterie.
- Paris (20 mars) : date, lieu, programme, inscription et relais diaspora; détails à confirmer.
- Coffee Talk (13 mai) : page distincte, ton sobre, sans live ni propos attribuables; valider prix/devise/capacité/inscription.
- Recette : attente et rappel réels testés; Coffee Talk sans élément live.

### 11 — Infos pratiques, Summit live et post-événement

- Avril : lieu, accès, hébergement, FAQ, programme PDF; test mobile/charge pour le pic du 13–15 mai et plan de repli.
- 14–15 mai : bandeau « En direct », programme du jour en tête, photos le soir même.
- J+1 remerciements; J+7 galerie 2027, vidéo, chiffres et partenaires; juin replays/témoignages/rapport; juillet–août veille; octobre archive 2027/save the date 2028.
- Recette : mode live activable/désactivable sans intervention code; charge simulée supportée.

## Socle technique transverse

- Outil analytics respectueux RGPD à choisir avant bascule; suivre newsletter, achat/clic achat, et chaque formulaire (intervenante, partenaire, bénévole, accréditation, manifeste, atelier).
- Paramètres UTM cohérents pour liens de campagnes.
- Mentions légales, confidentialité, cookies et information du responsable/éditeur/hébergeur à fournir et valider avant collecte/analytics.
- SEO : titre/description par route, sitemap, redirections 301 des URLs inventoriées.
- Performance : mobile <2,5 s visé, WebP, deux familles de polices maximum.
- Mobile-first : tester appareils courants, zones ≥44 px.
- Accessibilité : contraste 4,5:1, libellés, clavier, textes alternatifs.
- FR/EN avec sélecteur; partenaires/diaspora/billetterie prioritaires en décembre–février.
- Sauvegardes automatiques, environnement de test, accès nominatifs, mises à jour maîtrisées; exports et propriété des comptes/fichiers au nom de F-UNION.
- Recette : six événements analytics vérifiés avant bascule; aucun défaut accessibilité bloquant.

## Informations et décisions attendues de l'équipe

À fournir/valider avant les chantiers qui en dépendent :

1. Logo 2027 (variantes couleur/blanc/noir reçues et intégrées au header/footer); confirmer la version favicon et fournir/valider l'image de partage. Valider ou rejeter la palette ci-dessus et les règles typographiques officielles.
2. Chiffre 2026 (400 est provisoire), téléphone/WhatsApp, e-mail générique et coordonnées officielles.
3. Nom légal de l'éditeur, responsable du traitement, hébergeur, mentions légales/confidentialité/cookies; durée de conservation et procédure de retrait/suppression.
4. Responsable du site, disponibilité, valideurs éditoriaux par chantier, calendrier comité, accès au site de test/sauvegarde.
5. Newsletter : fournisseur, propriétaire du compte/liste, double opt-in, désinscription, destinataire de test et autorisation d'utiliser Web3Forms en transition.
6. Analytics/cookies : outil choisi, règles de consentement et accès/identifiants configurés par l'équipe.
7. Intervenantes : date de clôture, adresse équipe programme, délai de réponse, formulaires/uploads et textes finaux.
8. Photos : propriétaire, droits/licences, crédits, photos HD/galeries par journée, autorisation portraits/intervenantes.
9. Partenariats : offres/contreparties, chiffre validé, personne et coordonnées commerciales, PDF, logos autorisés, confirmation Season Media.
10. Billetterie : offres, prix, calendrier, liens sandbox et production, propriétaire Cynthia/équipe, politique de remboursement, offre diaspora, UTM, quotas/attente et confirmation paiement de test.
11. Manifeste : modérateur, canal de validation, politique de retrait, lieu de stockage/export et consentement final.
12. Presse/bénévoles : nom/contact presse, adresse pour notifications, kit média/communiqués/retombées, carte de presse, date de fermeture et outil d'export.
13. Programme/logistique : programme validé par jour, heures/salles/intervenantes, PDFs, quotas, lieux/hébergement/accès, infos Paris, Coffee Talk (prix/devise/capacité).
14. Jour J/après : équipe de garde, procédure d'escalade/plan de repli, responsable photo, assets vidéo, chiffre final et rapport Advocacy.
15. Anglais : traducteur/relecteur et textes approuvés; anglais partenaires, diaspora et billetterie.

### Décisions déjà établies à conserver

- Dates : Paris 20 mars 2027, Coffee Talk 13 mai, Summit à Douala 14–15 mai.
- Logo et slogans actuels conservés provisoirement; coordonnées provisoires non vérifiées.
- Chiffre 400 strictement provisoire; ne pas le publier comme confirmé.
- CTA transitoire « Être informée de l’ouverture »; formulaire Web3Forms d'intérêt distinct des candidatures.
- Ne pas promettre l'inscription à une newsletter, double opt-in, tarif ou achat tant que l'outil, le contenu et le test ne sont pas effectifs.
- Ne pas supprimer le contenu 2026 : l'archiver avec routes et redirections après inventaire et validation des droits.
