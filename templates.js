/* Modèles de départ. [[...]] marque ce que toi seul connais : l'outil le surligne et le rappelle avant l'envoi. */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(require('./core.js')); else root.Templates = f(root.Core); })(typeof self !== 'undefined' ? self : this, function (C) {
  const { card, text, section, gallery, sep, buttons, button, list, message } = C.make, B = (t, u, m, o) => Object.assign(C.banner(t, u, m), o), st = (e, x, y, s, r) => ({ e, ref: '', x, y, s, r });
  const T = (key, name, channel, why, blocks) => ({ key, name, channel, why, build: () => Object.assign(message(name, blocks()), { channel, raw: true }) });
  const all = [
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
    T('fonctionnement', 'Comment ça marche', '📖・comment-ça-marche', 'Ton service expliqué en trois étapes illustrées', () => [
      card('#6d6bff', [
        gallery([B('Comment ça marche', 'Trois étapes, aucune surprise', 'aurore', { size: 'l', bg: '#0f0e26', bg2: '#22c1ff', accent: '#6d5cff', round: 30, tsize: 96, fx: 'ombre', stickers: [st('🛍️', 1030, 215, 225, -10), st('✨', 870, 395, 88, 8), st('💸', 1108, 405, 112, 14)] })]),
        text("### Tu choisis, on s'occupe du reste\nTu gardes la main du début à la fin : **rien ne part sans ton accord**."),
        section("## Ouvre un ticket\nVa dans [[salon tickets]] et envoie la boutique, le montant et le pays de livraison.", 'image', C.badge('🎫', '1')),
        section("## Reçois ton prix\nOn te donne le prix exact et le délai, **avant** que tu paies quoi que ce soit.", 'image', C.badge('🏷️', '2')),
        section("## Suis ta commande\nTout se passe dans ton ticket, jusqu'à la livraison chez toi.", 'image', C.badge('📦', '3')),
        sep(),
        text("> ⏳ **Délai** : [[délai]]\n> 💳 **Paiements** : [[moyens de paiement]]\n> 🧾 **À partir de** : [[montant minimum]]"),
        sep(),
        buttons([button('Ouvrir un ticket', '[[salon tickets]]', '🎫'), button('Voir les boutiques', '[[salon boutiques]]', '🛍️')]),
        text("-# Une question avant de te lancer ? Pose-la en ticket, ça n'engage à rien."),
      ]),
    ]),
    T('boutiques', 'Nos boutiques', '🛍️・nos-boutiques', 'Un mur de boutiques qui se redessine tout seul', () => [
      card('#10b9a3', [
        gallery([B('Nos boutiques', 'Les réductions du moment', 'vagues', { size: 'l', bg: '#06231f', accent: '#10b9a3', round: 30, font: 'bulle', tsize: 112, fx: 'ombre', ink: '#ffffff', stickers: [st('🛒', 1000, 205, 220, -8), st('🏷️', 1112, 388, 116, 16), st('⚡', 858, 402, 88, -10)] })]),
        text("### Tu commandes comme d'habitude, tu paies moins cher\nLa réduction s'applique sur le total de ton panier."),
        Object.assign(list(), { view: 'image', look: { bg: '#0a1f1d', accent: '#10b9a3', ink: null, font: 'normal' } }),
        section("## Ta boutique n'est pas là ?\nDemande-la en ticket, on te dit vite si c'est possible.", 'image', C.badge('🔎')),
        buttons([button('Commander', '[[salon tickets]]', '🎫'), button('Comment ça marche', '[[salon comment ça marche]]', '📖')]),
        text("-# Les réductions peuvent changer : le prix donné dans ton ticket fait foi."),
      ]),
    ]),
    T('top', 'Top boutiques', '🔥・top-boutiques', 'Treize boutiques que les 15 à 25 ans connaissent, en grandes tuiles', () => [
      card('#ff3d81', [
        gallery([B('Top boutiques', 'Vos marques préférées', 'faisceau', { size: 'l', bg: '#2a0a3d', bg2: '#ff3d81', accent: '#ff3d81', ink: '#ffffff', round: 30, font: 'affiche', upper: true, tsize: 104, fx: 'ombre', stickers: [st('👟', 1035, 190, 215, -12), st('🎧', 1105, 400, 124, 12), st('🔥', 890, 410, 100, -8)] })]),
        Object.assign(list(), { view: 'image', look: { bg: '#160a20', accent: '#ff3d81', ink: null, font: 'normal', layout: 'vitrine' }, rows: 'Amazon 📦|Nike 👟|Adidas ⚽|JD Sports 🧢|Zara 👗|H&M 👕|Zalando 🛍️|Ralph Lauren 🧥|Apple 📱|Back Market ♻️|Dreame 🧹|Sephora 💄|Pandora 💍'.split('|').map(r => { const k = r.lastIndexOf(' '); return { st: 'ok', name: r.slice(0, k), deal: '', icon: r.slice(k + 1) }; }) }),
        text("### Il y en a bien d'autres, ne vous inquiétez pas\nVotre boutique n'est pas dans la liste ? Demandez-la en ticket."),
        buttons([button('Ouvrir un ticket', '[[salon tickets]]', '🎫'), button('Comment ça marche', '[[salon comment ça marche]]', '📖')]),
        text("-# Serveur indépendant, sans lien avec les marques citées."),
      ]),
    ]),
    T('rayons', 'Toutes nos boutiques', '🛒・toutes-les-boutiques', '140 boutiques en 9 rayons, les incontournables en premier', () => {
      const rayon = (color, bg, title, names) => card(color, [text('## ' + title), Object.assign(list(), { view: 'image', look: { bg, accent: color, ink: null, font: 'normal' }, rows: names.split('|').map(name => ({ st: 'ok', name, deal: '', icon: '' })) })]);
      return [
        card('#ff3d81', [
          gallery([B('Toutes nos boutiques', '140 marques, un seul ticket', 'faisceau', { size: 'l', bg: '#2a0a3d', bg2: '#ff3d81', accent: '#ff3d81', ink: '#ffffff', round: 30, font: 'affiche', upper: true, tsize: 104, fx: 'ombre', stickers: [st('🛍️', 1010, 225, 235, -8), st('⚡', 1125, 420, 110, 12), st('🔥', 860, 425, 100, -8)] })]),
          text("### Tu as déjà un panier en attente quelque part ?\nTrouve ta boutique, envoie ton panier en ticket et reçois ton prix **avant** de payer."),
        ]),
        rayon('#ff3d81', '#2b0a1a', '🔥 Les incontournables', "Amazon|Shein|Temu|Zalando|Nike|Adidas|Zara|H&M|Asos|Apple|Sephora|Back Market"),
        rayon('#ff6b35', '#2b120a', '👟 Baskets et sport', "JD Sports|Courir|Snipes|Size?|Asics|Salomon|Puma|Hoka|ON Running|Converse|Crocs|Timberland|Dr. Martens|Birkenstock|Wethenew|Footshop|Gymshark|Lululemon|Under Armour|Decathlon"),
        rayon('#b57bff', '#1c1030', '👕 Mode', "Bershka|Pull & Bear|Stradivarius|Mango|Uniqlo|Levi's|Hollister|Abercrombie|Weekday|COS|Arket|Massimo Dutti|Boohoo|PrettyLittleThing|Oh Polly|About You|Victoria's Secret|Intimissimi|Celio|La Redoute"),
        rayon('#ffd166', '#29210a', '🧢 Marques et streetwear', "Ralph Lauren|Lacoste|Carhartt|Stussy|Tommy Hilfiger|Calvin Klein|Hugo Boss|Supreme|Trapstar|Palm Angels|Ami Paris|Jacquemus|Maison Kitsuné|Casablanca|Stone Island|CP Company|Arc'teryx|Patagonia|Moncler|Canada Goose"),
        rayon('#3ea6ff', '#0a1c30', '🎧 Tech et gaming', "Sony|JBL|Bose|Dyson|Dreame|Ninja|Logitech|Secretlab|Wooting|Micromania|Microsoft|Lenovo|Google Store|OnePlus|Meta Store|DJI|GoPro|Garmin|Rhinoshield|Cybertek"),
        rayon('#ff7ab6', '#2d0f1f', '💄 Beauté et parfums', "Nocibé|Rituals|Huda Beauty|The Ordinary|MAC|YSL Beauty|Lancôme|Jo Malone|Estée Lauder|Guerlain|Marionnaud|ghd|My Origines|Horace|Flaconi|Arabian Oud"),
        rayon('#5fe0d0', '#0a2523', '💍 Bijoux, montres et lunettes', "Pandora|Swarovski|Histoire d'Or|Messika|Ray-Ban|Oakley|Meller|Casio|Seiko|Fossil|Claire's|Marc Orian"),
        rayon('#ff5a5a', '#2b0d0d', '💪 Fitness et nutrition', "Myprotein|Nutrimuscle|Bulk|ESN|Nutripure|Air Up|Venum|HomeFitness"),
        rayon('#6fdc6f', '#0e240f', '🎁 Cadeaux, bons plans et voyages', "AliExpress|Rakuten|Veepee|Showroomprivé|Lego|Jellycat|PSG Store|NBA Store|Fanatics|Nespresso|Airbnb|Booking"),
        card('#ff3d81', [
          text("## Ta boutique n'est pas là ?\nIl y en a bien d'autres. Demande la tienne en ticket, ça n'engage à rien."),
          buttons([button('Envoyer mon panier', '[[salon tickets]]', '🎫'), button('Comment ça marche', '[[salon comment ça marche]]', '📖')]),
          text("-# Serveur indépendant, sans lien avec les marques citées."),
        ]),
      ];
    }),
    T('gratuite', 'Commande gratuite', '🎁・commande-gratuite', 'Comment gagner une commande offerte', () => [
      card('#ffb020', [
        gallery([B('Commande gratuite', 'Offerte, pour de vrai', 'faisceau', { size: 'l', bg: '#ffb020', accent: '#ff5a1f', ink: '#2a1200', round: 30, font: 'affiche', upper: true, tsize: 112, stickers: [st('🎁', 1000, 235, 270, -8), st('🎉', 832, 405, 100, -14), st('⭐', 1130, 92, 84, 18)] })]),
        text("# Ta prochaine commande est offerte\n**Ce qu'il faut faire** : [[ce qu'il faut faire pour la gagner]]"),
        sep(),
        section("### Remplis la condition\nTon avancement se suit en ticket, demande quand tu veux.", 'image', C.badge('🤝', '1')),
        section("### Montre ta preuve\nOuvre un ticket dans [[salon tickets]] avec ta capture.", 'image', C.badge('📸', '2')),
        section("### Choisis ta commande\nOn vérifie, puis tu prends ce que tu veux dans [[salon boutiques]].", 'image', C.badge('🛍️', '3')),
        sep(),
        text("**Les conditions**\n- Valeur maximum : **[[valeur maximum offerte]]**\n- Une seule commande offerte par personne\n- Doubles comptes et fausses preuves : offre annulée"),
        buttons([button('Réclamer ma commande', '[[salon tickets]]', '🎁'), button('Voir les boutiques', '[[salon boutiques]]', '🛍️')]),
      ]),
    ]),
    T('ticket', 'Ouvrir un ticket', '🎫・ouvrir-un-ticket', 'Ce que tes membres doivent préparer', () => [
      card('#ff4d6d', [
        gallery([B('Ouvre ton ticket', 'On te répond, promis', 'orbites', { size: 'l', bg: '#22060f', accent: '#ff4d6d', ink: '#ffffff', round: 30, font: 'rond', tsize: 92, fx: 'ombre', stickers: [st('🎫', 1010, 230, 250, -12), st('💬', 868, 410, 96, 8), st('⚡', 1128, 420, 92, 12)] })]),
        text("### Un ticket, une commande\n[[comment ouvrir un ticket]]. Toi et le staff êtes les seuls à le voir."),
        sep(),
        section("### La boutique\nSon nom et le lien des articles que tu veux.", 'image', C.badge('🛍️', '1')),
        section("### Le montant\nLe total de ton panier, livraison comprise.", 'image', C.badge('💶', '2')),
        section("### Le pays de livraison\nLe pays suffit pour commencer. Garde ton adresse pour plus tard.", 'image', C.badge('🌍', '3')),
        sep(),
        text("> 🕐 **On répond** : [[horaires de réponse]]\n> 🔒 **Jamais** on ne te demandera ton mot de passe ni un code reçu par SMS."),
        buttons([button('Voir les boutiques', '[[salon boutiques]]', '🛍️'), button('Comment ça marche', '[[salon comment ça marche]]', '📖')]),
        text("-# Un seul ticket à la fois. Un ticket sans réponse de ta part finit par être fermé."),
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
  // Réponses d'exemple : elles remplissent la vitrine, et servent de point de départ quand on prend un exemple.
  all.demo = {
    'délai': '2 à 5 jours', 'moyens de paiement': 'PayPal, virement, crypto', 'montant minimum': '20 €', 'valeur maximum offerte': '50 €', "ce qu'il faut faire pour la gagner": 'invite 5 amis qui passent commande',
    'tes boutiques': 'Zara : 50 %\nNike : 40 %\n🆕 Apple : 20 %\nSephora : 35 %\nUber Eats : 60 %\nAmazon : 30 %\nIkea : 25 %\nDecathlon : 30 %\nBooking : en pause',
    'comment ouvrir un ticket': 'Clique sur le bouton juste en dessous', 'horaires de réponse': 'tous les jours, de 10 h à 22 h',
    'récompense du parrain': '5 € sur ta prochaine commande', 'récompense du filleul': '10 % sur sa première commande', 'palier 1': '10 € offerts', 'palier 2': 'une commande offerte', 'palier 3': 'le rôle VIP',
    'ce que fait le serveur en une phrase': 't\'aide à payer tes commandes moins cher', 'titre': 'Nouveauté', 'La nouvelle en une phrase': 'Dix nouvelles boutiques arrivent', 'Ce que ça change pour les membres': 'Tu peux déjà commander chez elles, avec les mêmes délais.', 'date': 'vendredi à 18 h', 'tout le monde, un rôle...': 'tout le monde', 'lien du bouton': 'https://discord.com', "ce que tu fais en cas de problème": 'On cherche une solution avec toi dans ton ticket.',
  };
  all.salons = { 'salon tickets': '🎫・ouvrir-un-ticket', 'salon boutiques': '🛍️・nos-boutiques', 'salon comment ça marche': '📖・comment-ça-marche', 'salon règles': '📜・règles' };
  return all;
});
