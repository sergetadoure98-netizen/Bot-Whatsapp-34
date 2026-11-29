const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true, args: ['--no-sandbox'] }
});

// TON NUMÉRO - TOGO
const MON_NUMERO = "22891239822";

client.on('qr', qr => {
  console.log('Utilise le code, pas le QR');
});

client.on('ready', () => console.log('BOT EN LIGNE 🔥'));

async function demarrer() {
  await client.initialize();
  try {
    const code = await client.requestPairingCode(MON_NUMERO);
    console.log('=================================');
    console.log('TON CODE DE CONNEXION EST :', code);
    console.log('=================================');
    console.log('Va dans WhatsApp > Appareils liés > Lier avec un numéro');
  } catch(e){
    console.log('Erreur:', e.message);
  }
}

demarrer();

// --- BOT QUIZ OTAKU + RIRE ---
let scores = {};
let quizEnCours = {};

const QUIZ = [
  { q: "Quel est le nom du démon renard dans Naruto ?", r: "kurama", options: "A) Kurama B) Sasuke C) Gamabunta" },
  { q: "Qui est le capitaine des Mugiwara ?", r: "luffy", options: "A) Zoro B) Luffy C) Sanji" },
  { q: "Héros de Solo Leveling ?", r: "sung jinwoo", options: "A) Sung Jinwoo B) Goku C) Tanjiro" },
  { q: "Pouvoir de Gojo ?", r: "infini", options: "A) Infini B) Feu C) Glace" },
  { q: "Dans Death Note, qui est Kira ?", r: "light", options: "A) L B) Light C) Ryuk" },
  { q: "Village de Naruto ?", r: "konoha", options: "A) Konoha B) Suna C) Kiri" },
  { q: "Père de Goku ?", r: "bardock", options: "A) Vegeta B) Bardock C) Broly" },
  { q: "Fruit de Luffy ?", r: "gomu", options: "A) Gomu Gomu B) Mera Mera C) Hie Hie" },
];

const BLAGUES = [
  "Pourquoi Goku ne perd jamais au foot ? Parce qu'il a le Kaioken 😂",
  "Otaku qui dit 'je vais dormir tôt' = mensonge niveau Madara 😭",
  "Moi : 'dernier épisode' - Aussi moi à 3h : encore 1 épisode 👀",
  "Ton crush te laisse en vu ? Entraînement comme Sasuke avec Sakura 💔",
  "Pourquoi les otakus sont forts en anglais ? À force de VOSTFR 😂",
];

client.on('message', async msg => {
  const text = msg.body.toLowerCase().trim();
  const chat = await msg.getChat();
  const sender = msg.author || msg.from;

  if(text === '!quiz'){
    const q = QUIZ[Math.floor(Math.random()*QUIZ.length)];
    quizEnCours[chat.id._serialized] = q;
    return msg.reply(`🎌 *QUIZ OTAKU*\n\n${q.q}\n${q.options}\n\nRéponds juste le nom !`);
  }
  if(text === '!blague' || text === '!rire'){
    return msg.reply(`😂 *BLAGUE OTAKU*\n\n${BLAGUES[Math.floor(Math.random()*BLAGUES.length)]}`);
  }
  if(text === '!menu' || text === '!help'){
    return msg.reply(`🤖 *BOT OTAKU - MENU*\n\n!quiz - Lancer un quiz\n!blague - Une blague\n!score - Classement\n!meme - Phrase drôle`);
  }
  if(text === '!score'){
    let classement = Object.entries(scores).sort((a,b)=>b[1]-a[1]).slice(0,5);
    if(!classement.length) return msg.reply("Pas encore de points, lance !quiz");
    let txt = "🏆 *CLASSEMENT OTAKU*\n\n";
    classement.forEach(([n,p],i)=> txt += `${i+1}. @${n.split('@')[0]} - ${p} pts\n`);
    return msg.reply(txt);
  }
  if(text === '!meme'){
    return msg.reply(`😭 *MEME OTAKU*\n\nMoi : "Je vais juste regarder 1 épisode"\nAussi moi à 3h du matin : "Encore 1, c'est l'arc final"`);
  }
  if(quizEnCours[chat.id._serialized]){
    let bonne = quizEnCours[chat.id._serialized];
    if(text.includes(bonne.r)){
      scores[sender] = (scores[sender]||0)+10;
      delete quizEnCours[chat.id._serialized];
      return msg.reply(`✅ BRAVO ! C'était *${bonne.r}* +10 pts ! Total: ${scores[sender]} pts\n\nTape *!quiz* pour continuer 🔥`);
    }
  }
});
