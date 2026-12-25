/* Modèles de départ. [[...]] marque ce que toi seul connais : l'outil le surligne et le rappelle avant l'envoi. */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(require('./core.js')); else root.Templates = f(root.Core); })(typeof self !== 'undefined' ? self : this, function (C) {
  const { card, text, section, gallery, sep, buttons, button, list, message } = C.make, B = C.banner;
  const T = (key, name, channel, why, blocks) => ({ key, name, channel, why, build: () => Object.assign(message(name, blocks()), { channel }) });
  return [
    T('regles', 'Règles', '📜・règles', 'Courtes, claires, avec la sanction', () => [
      card('#e5484d', [
        gallery([B('Règlement', 'À lire avant de participer', 'echo')]),
        text("# Les règles du serveur\nEn restant ici, tu acceptes ces règles. Elles s'appliquent partout, messages privés entre membres compris."),
        sep(),
        text("### 1. Respect\nPas d'insultes, de harcèlement ni de discrimination.\n### 2. Pas de pub\nAucun lien ni invitation sans l'accord du staff, même en message privé.\n### 3. Pas de spam\nUn message suffit. Évite les mentions inutiles.\n### 4. Le bon salon\nChaque sujet a sa place. Les demandes passent par un ticket.\n### 5. Pas d'arnaque\nFausses preuves, vol de compte ou usurpation : bannissement direct."),
        sep(),
        text("**Sanctions**\n> Avertissement, puis exclusion temporaire, puis bannissement.\n> Les cas graves vont directement au bannissement."),
        text("-# Une question ou un problème ? Ouvre un ticket dans [[salon tickets]]."),
      ]),
    ]),
    T('fonctionnement', 'Comment ça marche', '📖・comment-ça-marche', 'Ton service expliqué en trois étapes', () => [
      card('#3e9bff', [
        gallery([B('Comment ça marche', 'Trois étapes, aucune surprise', 'relief')]),
        text("## 1️⃣ Tu ouvres un ticket\nVa dans [[salon tickets]] et dis la boutique, le montant et le pays de livraison."),
        text("## 2️⃣ On te donne ton prix\nTu reçois le prix exact et le délai **avant** de payer quoi que ce soit."),
        text("## 3️⃣ Tu suis ta commande\nTout se passe dans ton ticket, du début à la livraison."),
        sep(),
        text("**À savoir**\n> ⏳ Délai habituel : [[délai]]\n> 💳 Paiements acceptés : [[moyens de paiement]]\n> 📦 Montant minimum : [[montant minimum]]"),
        sep(),
        section("**Quelles boutiques ?**\nLa liste à jour est dans [[salon boutiques]].", 'button', button('Voir les boutiques', '[[salon boutiques]]', '🛍️')),
        section("**Prêt à commander ?**\nUne question se pose aussi en ticket.", 'button', button('Ouvrir un ticket', '[[salon tickets]]', '🎫')),
      ]),
    ]),
    T('boutiques', 'Nos boutiques', '🛍️・nos-boutiques', 'Une liste que tu mets à jour en deux secondes', () => [
      card('#12a594', [
        gallery([B('Nos boutiques', 'Les réductions du moment', 'trame')]),
        text("Tu commandes comme d'habitude, tu paies moins cher."),
        sep(),
        list(),
        sep(),
        text("🟢 disponible  🆕 nouveau  🟠 en pause"),
        section("**Ta boutique n'est pas là ?**\nDemande, on te dit si c'est possible.", 'button', button('Demander', '[[salon tickets]]', '🎫')),
      ]),
    ]),
    T('gratuite', 'Commande gratuite', '🎁・commande-gratuite', "Comment gagner une commande offerte", () => [
      card('#f5a524', [
        gallery([B('Commande gratuite', 'Offerte, voilà comment', 'faisceau')]),
        text("# 🎁 Ta commande offerte\n[[ce qu'il faut faire pour la gagner]]"),
        sep(),
        text("### Comment la récupérer\n1. Remplis la condition ci-dessus\n2. Ouvre un ticket dans [[salon tickets]] avec ta preuve\n3. On vérifie, puis tu choisis ta commande"),
        sep(),
        text("### Les conditions\n- Valeur maximum : [[valeur maximum offerte]]\n- Une seule commande offerte par personne\n- Les doubles comptes et les fausses preuves annulent l'offre"),
        buttons([button('Réclamer ma commande', '[[salon tickets]]', '🎁'), button('Voir les boutiques', '[[salon boutiques]]', '🛍️')]),
      ]),
    ]),
    T('parrainage', 'Parrainage', '🤝・parrainage', 'Ce que gagnent les deux personnes', () => [
      card('#30a46c', [
        gallery([B('Parrainage', 'Invite un ami, vous gagnez tous les deux', 'faisceau')]),
        text("# Invite et gagne\n**Toi** : [[récompense du parrain]]\n**Ton ami** : [[récompense du filleul]]"),
        sep(),
        text("### Comment faire\n1. Crée ton lien d'invitation permanent\n2. Ton ami rejoint et passe sa première commande\n3. Il donne ton pseudo dans son ticket\n4. Vous recevez vos récompenses"),
        sep(),
        text("### Les paliers\n🥉 **3 filleuls** : [[palier 1]]\n🥈 **10 filleuls** : [[palier 2]]\n🥇 **25 filleuls** : [[palier 3]]"),
        text("-# Seuls les filleuls qui commandent comptent. Les doubles comptes annulent le parrainage."),
      ]),
    ]),
    T('bienvenue', 'Bienvenue', '👋・bienvenue', 'Les trois premiers gestes à faire', () => [
      card('#f5a524', [
        gallery([B('Bienvenue', 'Content de te voir ici', 'trame')]),
        text("# Salut, installe-toi\nIci, on [[ce que fait le serveur en une phrase]]."),
        sep(),
        text("**Commence par là**\n1. Lis les règles dans [[salon règles]]\n2. Regarde comment ça marche dans [[salon comment ça marche]]\n3. Pose ta question dans [[salon tickets]]"),
      ]),
    ]),
    T('annonce', 'Annonce', '📣・annonces', 'Une nouvelle, une date, un bouton', () => [
      card('#d6409f', [
        gallery([B('[[titre]]', '', 'faisceau')]),
        text("# [[La nouvelle en une phrase]]\n[[Ce que ça change pour les membres]]"),
        sep(),
        text("**Quand** : [[date]]\n**Pour qui** : [[tout le monde, un rôle...]]"),
        buttons([button('En savoir plus', '[[lien du bouton]]', '📣')]),
      ]),
    ]),
    T('faq', 'Questions fréquentes', '❓・faq', 'Les réponses que tu répètes tout le temps', () => [
      card('#8e8cff', [
        gallery([B('FAQ', 'Ta réponse est sûrement ici', 'relief')]),
        text("### Combien de temps ça prend ?\n[[délai]]\n### Comment payer ?\n[[moyens de paiement]]\n### Et si ça se passe mal ?\n[[ce que tu fais en cas de problème]]\n### Je suis nouveau, je commence par quoi ?\nPar [[salon comment ça marche]], tout y est expliqué."),
        sep(),
        text("-# Pas de réponse ici ? Ouvre un ticket, on complète la liste ensuite."),
      ]),
    ]),
    T('vide', 'Page blanche', '', 'Une carte vide, à toi de jouer', () => [card('#5865f2', [text('# Ton titre\nTon texte ici.')])]),
  ];
});
