// Fabrique les pages du site (anglais à la racine, français dans fr/).  Usage : node scripts/build.mjs
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
// ---- À REMPLIR ----
const SITE = 'https://adem-s.github.io/pigeon-war-site';   // puis https://pigeonwar.ideonot.com quand le domaine est branché
const DOMAINE = '';            // 'pigeonwar.ideonot.com' : écrit le fichier CNAME
const EMAIL = 'support@ideonot.com';   // adresse de contact publique
const EDITEUR_ADMOB = '';      // 'pub-1234567890123456' : écrit app-ads.txt
const APP_STORE_ID = '';       // numéro Apple de l'app ; vide = « Bientôt »
// -------------------
const EDITEUR = 'Ideonot';
const DATE = { en: 'December 30, 2026', fr: '30 décembre 2026' };
const POMME = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.3-.88-2.33-3.5zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.68-.92 2.67.97.07 1.96-.49 2.56-1.22z"/></svg>';
const lien = (u, t = u.replace('https://', '')) => `<a href="${u}">${t}</a>`;

const T = {
  en: {
    autre: 'fr', autreNom: 'Français', menu: ['Privacy', 'Support'],
    store: APP_STORE_ID ? ['Download on the', 'App Store'] : ['Coming soon on the', 'App Store'],
    titre: 'Pigeon War, the game', desc: 'One pigeon, then an army. Free your friends, smash everything and face bosses that are far too big. Coming to iPhone.',
    h1: 'One pigeon.<br>One army.', intro: 'The city is done with pigeons. The pigeons disagree. Slide your finger, aim, and face furious grannies, cats and bosses that are far too big.',
    h2: 'Smash. Grow. Try again.',
    points: [
      ['Smash everything', 'Open cages, blow up bins, win weapons. Each obstacle you break makes your flock stronger, while the crowd keeps coming.'],
      ['Pick your path', 'A red zone costs you pigeons, unless you shoot it enough to turn it around.'],
      ['Beat huge bosses', 'The chef and his pan, the boxer, the gorilla, the tomcat… Each one hits in its own way.'],
      ['Get stronger', 'Every run earns coins, even when you lose. Damage, fire rate, income: the next one goes a little further.'],
    ],
    galerie: 'Inside the game', alt: ['The pigeon army faces the crowd at the market', 'The chef boss in the park', 'Three red zones in the city', 'The boxer dog boss at night', 'The upgrades before a run', 'Zones and obstacles in the snow'],
    fin: 'Ten levels, zero mercy', finTexte: 'Free, one finger, no account, and it works offline.',
    conf: 'Privacy policy', aide: 'Support', maj: 'Last updated: ',
    contact: EMAIL ? `<p><a href="mailto:${EMAIL}">${EMAIL}</a></p>` : '<p>The game is not out yet. The contact address will be published here before release.</p>',
    ch: 'Contact',
    privacy: [
      ['In short', `<p>Pigeon War is published by ${EDITEUR}. The game has no account, no sign-up and no server. Your progress, coins and settings stay on your phone. We receive no information about you.</p>`],
      ['Ads', `<p>The game is free thanks to Google AdMob ads. To show and count them and to prevent fraud, Google may collect:</p><ul><li>your phone's advertising identifier, only if you allow it when Apple asks;</li><li>an identifier specific to the app;</li><li>an approximate location (your region), based on the IP address;</li><li>the ads you saw and tapped;</li><li>technical information (phone model, launch time, errors).</li></ul><p>Where the law requires it, as in Europe, a window asks for your choice before the first ad. You can change your mind at any time: game Settings, “Ad choices” button. You can also refuse tracking in the iPhone settings: Privacy &amp; Security, then Tracking.</p><p>How Google uses this information: ${lien('https://policies.google.com/technologies/partner-sites')}.</p>`],
      ['Purchases', '<p>Purchases go through the App Store. Apple handles the payment: we never see your name or your card. The game only learns which item was bought, so it can give it to you.</p>'],
      ['Children', '<p>Pigeon War is not directed at children under 13, and we do not knowingly collect information about them.</p>'],
      ['Your rights', '<p>We keep nothing about you, so there is nothing for us to delete. To erase your progress: game Settings, “Erase progress”, or delete the app. For Google\'s data, contact Google through the link above. You can also lodge a complaint with your data protection authority.</p>'],
      ['This website', '<p>This website uses no cookies and no analytics. It is hosted by GitHub Pages, which may keep technical logs such as IP addresses.</p>'],
    ],
    qh: 'Frequent questions',
    faq: [
      ['I changed phones. How do I get “No Ads” back?', 'In the game, open Settings, then “Restore purchases”, with the same Apple Account. Gems already received and your progress stay on the old phone.'],
      ['I paid but received nothing.', 'Close the game and open it again with a connection: unfinished purchases are delivered at launch.'],
      ['How do I get a refund?', `Apple handles refunds: ${lien('https://reportaproblem.apple.com')}.`],
      ['How do I change my ad choices?', 'Game Settings, “Ad choices”. The button appears where the law requires it.'],
      ['How do I start over?', 'Game Settings, “Erase progress”. You go back to level 1 without coins or upgrades. Your gems, purchases and settings are kept.'],
    ],
    perdu: 'This page flew away', retour: 'Back to the game',
  },
  fr: {
    autre: 'en', autreNom: 'English', menu: ['Confidentialité', 'Aide'],
    store: APP_STORE_ID ? ['Télécharger dans', 'l’App Store'] : ['Bientôt sur', 'l’App Store'],
    titre: 'Pigeon War, le jeu', desc: 'Un pigeon, puis une armée. Libère tes copains, casse tout et affronte des boss beaucoup trop grands. Bientôt sur iPhone.',
    h1: 'Un pigeon.<br>Une armée.', intro: 'La ville ne veut plus de pigeons. Les pigeons ne sont pas d’accord. Glisse ton doigt, vise, et affronte des mamies furieuses, des chats et des boss beaucoup trop grands.',
    h2: 'Casse. Grandis. Recommence.',
    points: [
      ['Casse tout', 'Ouvre des cages, explose des poubelles, gagne des armes. Chaque obstacle cassé rend ta troupe plus forte, pendant que la foule avance.'],
      ['Fais les bons choix', 'Une zone rouge te fait perdre des pigeons, sauf si tu tires assez dessus pour la remonter.'],
      ['Bats des boss énormes', 'Le chef et sa poêle, le boxeur, le gorille, le matou… Chacun a sa façon de taper.'],
      ['Deviens plus fort', 'Chaque partie rapporte des pièces, même quand tu perds. Dégâts, cadence, revenus : la suivante va un peu plus loin.'],
    ],
    galerie: 'Dans le jeu', alt: ['L’armée de pigeons face à la foule au marché', 'Le boss chef cuisinier dans le parc', 'Trois zones rouges dans la ville', 'Le boss chien boxeur la nuit', 'Les améliorations avant une partie', 'Des zones et des obstacles dans la neige'],
    fin: 'Dix niveaux sans pitié', finTexte: 'Gratuit, à un doigt, sans compte, et même sans connexion.',
    conf: 'Confidentialité', aide: 'Aide', maj: 'Mise à jour : ',
    contact: EMAIL ? `<p><a href="mailto:${EMAIL}">${EMAIL}</a></p>` : '<p>Le jeu n’est pas encore sorti. L’adresse de contact sera publiée ici avant la sortie.</p>',
    ch: 'Nous écrire',
    privacy: [
      ['En bref', `<p>Pigeon War est édité par ${EDITEUR}. Le jeu n’a ni compte, ni inscription, ni serveur. Ta progression, tes pièces et tes réglages restent sur ton téléphone. Nous ne recevons aucune information sur toi.</p>`],
      ['Les pubs', `<p>Le jeu est gratuit grâce aux pubs de Google AdMob. Pour les afficher, les compter et éviter la fraude, Google peut recueillir :</p><ul><li>l’identifiant publicitaire du téléphone, seulement si tu l’autorises quand Apple te pose la question ;</li><li>un identifiant propre à l’app ;</li><li>une position approximative (la région), déduite de l’adresse IP ;</li><li>les pubs vues et touchées ;</li><li>des informations techniques (modèle du téléphone, temps de lancement, erreurs).</li></ul><p>Là où la loi l’exige, comme en Europe, une fenêtre te demande ton choix avant la première pub. Tu peux changer d’avis à tout moment : Paramètres du jeu, bouton « Choix des pubs ». Tu peux aussi refuser le suivi dans les réglages de l’iPhone : Confidentialité et sécurité, puis Suivi.</p><p>Comment Google utilise ces informations : ${lien('https://policies.google.com/technologies/partner-sites')}.</p>`],
      ['Les achats', '<p>Les achats passent par l’App Store. Apple s’occupe du paiement : nous ne voyons ni ton nom, ni ta carte. Le jeu apprend seulement quel objet a été acheté, pour te le donner.</p>'],
      ['Les enfants', '<p>Pigeon War n’est pas destiné aux enfants de moins de 13 ans, et nous ne recueillons pas sciemment d’informations sur eux.</p>'],
      ['Tes droits', '<p>Comme nous ne gardons rien sur toi, il n’y a rien à effacer chez nous. Pour effacer ta progression : Paramètres du jeu, « Effacer la progression », ou supprime l’app. Pour les données de Google, adresse-toi à Google avec le lien ci-dessus. Tu peux aussi saisir l’autorité de protection des données de ton pays (en France, la CNIL).</p>'],
      ['Ce site', '<p>Ce site n’utilise ni cookies, ni mesure d’audience. Il est hébergé par GitHub Pages, qui peut garder des journaux techniques comme les adresses IP.</p>'],
    ],
    qh: 'Questions fréquentes',
    faq: [
      ['J’ai changé de téléphone. Comment retrouver « Sans pubs » ?', 'Dans le jeu, ouvre les Paramètres, puis « Restaurer les achats », avec le même compte Apple. Les diamants déjà reçus et ta progression restent sur l’ancien téléphone.'],
      ['J’ai payé mais je n’ai rien reçu.', 'Ferme le jeu et rouvre-le avec une connexion : les achats en attente sont donnés au lancement.'],
      ['Comment être remboursé ?', `C’est Apple qui s’en occupe : ${lien('https://reportaproblem.apple.com')}.`],
      ['Comment changer mes choix sur les pubs ?', 'Paramètres du jeu, « Choix des pubs ». Le bouton apparaît là où la loi l’exige.'],
      ['Comment recommencer à zéro ?', 'Paramètres du jeu, « Effacer la progression ». Tu repars au niveau 1, sans pièces ni améliorations. Tes diamants, tes achats et tes réglages sont gardés.'],
    ],
    perdu: 'Cette page s’est envolée', retour: 'Retour au jeu',
  },
};

// Tous les liens sont relatifs : le site marche à l'adresse GitHub comme sur ton domaine.
function page(l, fichier, titre, corps, classe = '') {
  const t = T[l], r = l === 'en' ? '' : '../', p = fichier === 'index.html' ? '' : fichier;
  const ici = `${SITE}/${l === 'fr' ? 'fr/' : ''}${p}`;
  const autre = l === 'en' ? `fr/${p}` : `../${p}` ;
  const saute = l === 'en' ? `<script>try{var l=localStorage.getItem('lang');if(l!=='en'&&(l==='fr'||/^fr\\b/i.test(navigator.language||'')))location.replace('fr/${p}'+location.hash)}catch(e){}</script>\n` : '';
  const html = `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${t.desc}">
<link rel="canonical" href="${ici}">
<link rel="alternate" hreflang="en" href="${SITE}/${p}">
<link rel="alternate" hreflang="fr" href="${SITE}/fr/${p}">
<meta name="theme-color" content="${classe ? '#ffdf1f' : '#4c2d89'}">
${APP_STORE_ID ? `<meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}">\n` : ''}<meta property="og:type" content="website">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${t.desc}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${SITE}/assets/partage.jpg">
<link rel="icon" href="${r}assets/favicon.png">
<link rel="apple-touch-icon" href="${r}assets/icone-180.png">
<link rel="stylesheet" href="${r}assets/style.css">
${saute}</head>
<body class="${classe}">
${corps(r, `<header><a class="marque" href="./"><img src="${r}assets/icone-180.png" alt="" width="180" height="180">Pigeon War</a><a class="langue" href="${autre || './'}" hreflang="${t.autre}" lang="${t.autre}" onclick="try{localStorage.setItem('lang','${t.autre}')}catch(e){}">${t.autreNom}</a></header>`)}
<footer><span>© 2026 ${EDITEUR}</span><a href="privacy.html">${t.menu[0]}</a><a href="support.html">${t.menu[1]}</a>${EMAIL ? `<a href="mailto:${EMAIL}">${EMAIL}</a>` : ''}</footer>
</body>
</html>
`;
  mkdirSync(join(RACINE, l === 'fr' ? 'fr' : '.'), { recursive: true });
  writeFileSync(join(RACINE, l === 'fr' ? 'fr' : '.', fichier), html);
}

for (const l of ['en', 'fr']) {
  const t = T[l];
  const dedans = `${POMME}<span><small>${t.store[0]}</small>${t.store[1]}</span>`;
  const store = APP_STORE_ID ? `<a class="store" href="https://apps.apple.com/app/id${APP_STORE_ID}">${dedans}</a>` : `<span class="store">${dedans}</span>`;
  page(l, 'index.html', t.titre, (r, haut) => `<div class="accueil">${haut}
<div class="mots"><h1>${t.h1}</h1><p>${t.intro}</p>${store}</div>
<div class="scene"><img src="${r}assets/boxeur.webp" alt="${t.alt[3]}" width="1319" height="2250"></div>
</div>
<main>
<section class="bande jaune"><div class="dans"><h2>${t.h2}</h2><div class="points">${t.points.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></div></section>
<section class="bande ciel" style="padding-inline:0"><h2 style="padding-inline:max(5vw,18px)">${t.galerie}</h2><div class="images" tabindex="0" role="group" aria-label="${t.galerie}">${t.alt.map((a, i) => `<img src="${r}assets/${l}${i + 1}.webp" alt="${a}" width="660" height="1434" loading="lazy">`).join('')}</div></section>
<section class="bande fin"><div class="dans"><img src="${r}assets/icone-180.png" alt="" width="180" height="180"><div><h2>${t.fin}</h2><p>${t.finTexte}</p>${store}</div></div></section>
</main>`);
  page(l, 'privacy.html', `Pigeon War : ${t.conf}`, (r, haut) => `${haut}<main class="texte"><h1>${t.conf}</h1><p class="date">${t.maj}${DATE[l]}</p>${t.privacy.map(([a, b]) => `<h2>${a}</h2>${b}`).join('\n')}<h2>${t.ch}</h2>${t.contact}</main>`, 'page');
  page(l, 'support.html', `Pigeon War : ${t.aide}`, (r, haut) => `${haut}<main class="texte"><h1>${t.aide}</h1><h2>${t.ch}</h2>${t.contact}<h2>${t.qh}</h2>${t.faq.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</main>`, 'page');
}
// Page introuvable : servie à n'importe quelle adresse, donc liens complets et style dedans.
writeFileSync(join(RACINE, '404.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pigeon War</title><body style="margin:0;min-height:100vh;display:grid;place-content:center;gap:12px;padding:24px;text-align:center;background:#4b427c;color:#fff4dc;font:18px/1.5 system-ui,sans-serif"><h1 style="margin:0">${T.en.perdu}</h1><a style="color:#ffdf1f" href="${SITE}/">${T.en.retour}</a><a style="color:#ffdf1f" href="${SITE}/fr/">${T.fr.retour}</a></body></html>\n`);
const option = (nom, texte) => texte ? writeFileSync(join(RACINE, nom), texte + '\n') : rmSync(join(RACINE, nom), { force: true });
option('CNAME', DOMAINE);
option('app-ads.txt', EDITEUR_ADMOB && `google.com, ${EDITEUR_ADMOB}, DIRECT, f08c47fec0942fa0`);
console.log('Site fabriqué.', EMAIL ? '' : 'Il manque EMAIL.', EDITEUR_ADMOB ? '' : 'Il manque EDITEUR_ADMOB.');
