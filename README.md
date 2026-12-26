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

## Quatre exemples prêts à prendre

<table><tr>
<td width="25%"><img src="docs/exemple-fonctionnement.jpg" alt="Exemple : comment ça marche"></td>
<td width="25%"><img src="docs/exemple-boutiques.jpg" alt="Exemple : nos boutiques"></td>
<td width="25%"><img src="docs/exemple-gratuite.jpg" alt="Exemple : commande gratuite"></td>
<td width="25%"><img src="docs/exemple-ticket.jpg" alt="Exemple : ouvrir un ticket"></td>
</tr></table>

[Voir les onze exemples dans l'outil](https://ezbg.github.io/enseigne/#exemples)

## Ce que ça fait

| | |
|---|---|
| **Il reconnaît ton serveur** | Colle une invitation : le nom, le logo et les couleurs sont détectés, et 12 styles sont construits pour toi. Un clic et tous tes messages les prennent. |
| **Coller et détecter** | Un règlement écrit en vrac, une liste de boutiques, un webhook, un ancien message : `Ctrl V` n'importe où, l'outil comprend et met en forme. |
| **Un vrai studio de bannières** | 14 fonds, 11 polices, effets, logo, emojis, photo, cadre. Tu déplaces tout à la souris sur l'image. **Mélanger** propose 12 idées à la fois. |
| **Une liste de boutiques vivante** | Environ 250 enseignes reconnues, rangées par catégorie. En texte, ou en mur d'images qui se redessine tout seul. |
| **Plusieurs salons d'un coup** | Réponds une fois aux questions, les messages sortent remplis dans le même style. |
| **Une image par boutique** | Poser les logos un par un ouvre la recherche, tu copies, Ctrl+V, et la suivante arrive. Avec des fichiers, `nike.png` va tout seul sur Nike. |
| **Mur en vitrine** | La première boutique en grand, les autres autour. Les marges des logos sont coupées et la plaque s'adapte : un logo blanc se pose direct sur le sombre. |
| **À plusieurs en direct** | Partager, Démarrer le direct, envoie le lien à ton pote : vous travaillez sur le même projet en même temps : tous les messages, les images, le style, les salons et les emojis. Chacun voit où l'autre est. |
| **Tu cliques sur le message** | L'aperçu est l'éditeur. Un contrôle signale lien oublié, texte trop long ou case vide avant l'envoi. |
| **Modifier après publication** | Le même message se met à jour, sans repost. **Tout publier** envoie seulement ce qui a changé. |
| **Webhook, bot ou code** | Publie depuis la page, ou copie le code exact en discord.js, discord.py ou JSON. |

![Le studio de bannières](docs/studio.jpg)

![Le style du serveur, détecté depuis son invitation](docs/style.jpg)

![Le même outil prend la couleur du message](docs/regles.jpg)

## Publier sur ton serveur

**Avec un webhook (conseillé).** Dans Discord : Modifier le salon, Intégrations, Webhooks, Nouveau webhook, Copier l'URL. Dans Enseigne : Publier, puis colle l'adresse.

**Avec ton bot.** Dans Publier, choisis Ton bot et colle son jeton. Les salons, rôles et emojis du serveur arrivent dans les menus. Le bot doit pouvoir voir le salon, y écrire et y joindre des fichiers.

**Tout publier.** Chaque message retient son salon. Un seul bouton envoie les nouveaux et met à jour ceux qui ont changé.

## Travailler à plusieurs

Partager, puis **Démarrer le direct** : le lien est copié. Ton pote l'ouvre, met son nom, et vous êtes sur le même projet. Clique sur sa pastille pour aller là où il est. Ses brouillons à lui restent chez lui. Annuler ne défait que tes propres changements. Si l'un perd le réseau, tout se fusionne à son retour.

Le site n'a pas de serveur : les changements passent par deux relais publics gratuits (HiveMQ et EMQX), chiffrés en AES-GCM avec une clé qui n'existe que dans le lien. Deux limites : ces relais ne garantissent pas d'être toujours disponibles, et pour qu'un nouveau venu reçoive le projet, au moins une personne doit avoir la page ouverte. Quiconque a le lien peut modifier. Un seul onglet par navigateur tient le direct : le dernier ouvert.

## Raccourcis

| Touche | Action |
|---|---|
| `Ctrl Z` / `Ctrl Maj Z` | Annuler, rétablir |
| `Ctrl B` `Ctrl I` `Ctrl U` | Gras, italique, souligné |
| `Entrée` sur un bloc | L'ouvrir |
| `Alt ↑` `Alt ↓` sur un bloc | Le déplacer |
| `Suppr` | Supprimer le bloc choisi |
| Écrire après un clic sur un bloc | Compléter son texte |
| Coller ou déposer une image | L'ajouter au message |
| `:fire:` | Devient 🔥 |

## Ta propre copie

Télécharge le dépôt et ouvre `index.html`, ou fais un fork puis active **Settings**, **Pages**, branche **main**.

## Sécurité

* Tes messages, images et webhooks restent dans ton navigateur. La page ne parle qu'à Discord, et charge les images des emojis depuis jsDelivr.
* Le jeton du bot n'est jamais enregistré. Il disparaît à la fermeture de la page.
* Les liens de partage, le direct et les sauvegardes ne contiennent ni webhook ni jeton.
* Ne mets jamais une adresse de webhook dans ce dépôt : toute personne qui la lit peut écrire dans ton salon.

## Bon à savoir

* Les messages utilisent les Components V2, le format actuel de Discord. Il permet plusieurs images, des séparateurs et de vrais titres dans la carte, mais pas les colonnes des anciens embeds. Un ancien embed importé est converti.
* Les boutons ouvrent un lien. Un bouton qui crée un ticket ou donne un rôle a besoin du code de ton bot.
* Limites de Discord : 4000 caractères, 40 éléments et 10 images par bloc. Un message trop long se coupe en un clic.

## Tests

```
node tests/core.test.js
node tests/detect.test.js
node tests/live.test.js
```

Polices libres, licences dans `fonts/`. Emojis Twemoji sous CC BY 4.0.
