<div align="center">
  <picture><source media="(max-width: 600px)" srcset="assets/readme/banner-mobile.svg"><img src="assets/readme/banner.svg" alt="Enseigne: Compose tes messages Discord en cliquant dessus" width="100%"></picture>
</div>

<br>

<p align="center">
  <img src="assets/readme/step-1.svg" alt="1. Choisis un modèle : règles, parrainage, FAQ" width="260">
  <img src="assets/readme/step-2.svg" alt="2. Clique et modifie : texte, couleur, bannière" width="260">
  <img src="assets/readme/step-3.svg" alt="3. Publie : par webhook ou par bot" width="260">
</p>

<h3 align="center"><a href="https://ezbg.github.io/enseigne/">Ouvrir Enseigne</a></h3>

![Le message de parrainage en cours d'édition](docs/parrainage.jpg)

Rien à installer et aucun compte : tout reste dans ton navigateur.

## Ce que ça fait

| | |
|---|---|
| **Tu cliques sur le message** | Pas de formulaire à remplir en devinant le résultat. Le bloc cliqué s'ouvre, le reste se déplace à la souris. |
| **Des bannières sans Photoshop** | Tape un titre, choisis un fond parmi 7 (motif, dégradé, uni ou ta photo), les couleurs, les lettres et la hauteur. Elle se dessine en direct et part avec le message. |
| **Plusieurs salons d'un coup** | Choisis tes salons, réponds une fois aux questions, et les messages sortent remplis dans le même style. |
| **Une vraie liste de boutiques** | Colle ta liste, mets une boutique en pause ou en nouveauté en un clic, trie de A à Z, republie. |
| **Huit modèles prêts** | Comment ça marche, boutiques, commande gratuite, règles, parrainage, bienvenue, annonce, FAQ. |
| **Un contrôle avant l'envoi** | Lien oublié, texte trop long, salon pas cliquable, emoji qui ne passera pas : c'est dit avant, avec un clic pour y aller. |
| **Modifier après publication** | Change tes règles un mois plus tard : le même message se met à jour, sans repost. |
| **Webhook, bot ou code** | Publie depuis la page, ou copie le code exact en discord.js, discord.py ou JSON. |

![Le même outil prend la couleur du message](docs/regles.jpg)

## Publier sur ton serveur

**Avec un webhook (conseillé).** Dans Discord : Modifier le salon, Intégrations, Webhooks, Nouveau webhook, Copier l'URL. Dans Enseigne : Publier, puis colle l'adresse.

**Avec ton bot.** Dans Publier, choisis Ton bot et colle son jeton. Les salons, rôles et emojis du serveur arrivent dans les menus. Le bot doit pouvoir voir le salon, y écrire et y joindre des fichiers.

**Tout publier.** Chaque message retient son salon. Un seul bouton envoie les nouveaux et met à jour ceux qui ont changé.

## Raccourcis

| Touche | Action |
|---|---|
| `Ctrl Z` / `Ctrl Maj Z` | Annuler, rétablir |
| `Ctrl B` `Ctrl I` `Ctrl U` | Gras, italique, souligné |
| `Entrée` sur un bloc | L'ouvrir |
| `Alt ↑` `Alt ↓` sur un bloc | Le déplacer |
| `Suppr` sur un bloc | Le supprimer |
| Coller ou déposer une image | L'ajouter au message |
| `:fire:` | Devient 🔥 |

## Ta propre copie

Télécharge le dépôt et ouvre `index.html`, ou fais un fork puis active **Settings**, **Pages**, branche **main**.

## Sécurité

* Tes messages, images et webhooks restent dans ton navigateur. La page ne parle qu'à Discord, et charge les images des emojis depuis jsDelivr.
* Le jeton du bot n'est jamais enregistré. Il disparaît à la fermeture de la page.
* Les liens de partage et les sauvegardes ne contiennent ni webhook ni jeton.
* Ne mets jamais une adresse de webhook dans ce dépôt : toute personne qui la lit peut écrire dans ton salon.

## Bon à savoir

* Les messages utilisent les Components V2, le format actuel de Discord. Il permet plusieurs images, des séparateurs et de vrais titres dans la carte, mais pas les colonnes des anciens embeds. Un ancien embed importé est converti.
* Les boutons ouvrent un lien. Un bouton qui crée un ticket ou donne un rôle a besoin du code de ton bot.
* Limites de Discord : 4000 caractères, 40 éléments et 10 images par bloc. Un message trop long se coupe en un clic.

## Tests

```
node tests/core.test.js
```

Polices Archivo et Noto Sans sous licence OFL (textes dans `fonts/`). Emojis Twemoji sous CC BY 4.0.
