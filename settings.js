const settings = {
  packname: process.env.BOT_PACKNAME || 'MEHBOOB - MD BOT',
  author: process.env.BOT_AUTHOR || '𝗠𝗲𝗵𝗯𝗼𝗼𝗯 - 𝗠𝗗',
  botName: process.env.BOT_NAME || "〔 𝗠𝗲𝗵𝗯𝗼𝗼𝗯 - 𝗠𝗗 〕",
  botOwner: process.env.BOT_OWNER || '𝗠𝗲𝗵𝗯𝗼𝗼𝗯 - 𝗠𝗗',
  ownerNumber: process.env.OWNER_NUMBER || '923258454792', // Pakistan number format without + symbol
  ownerNumbers: (process.env.OWNER_NUMBERS || '923258454792').split(','),
  commandMode: process.env.BOT_MODE || "public",
  description: "Ultra-Fast Lightweight Mini WhatsApp Bot",
  version: "1.0.0",
  channelLink: "https://whatsapp.com/channel/0029VbBRITODzgTGQhZSFT3P",
  newsletterJid: "120363404139113188@newsletter",
  autoFollowChannels: [
    "120363421676417753@newsletter",
    "120363404139113188@newsletter",
    "120363408484963246@newsletter",
    "120363400318546224@newsletter",
    "120363428276155826@newsletter",
    "120363426441962756@newsletter"
  ]
};

module.exports = settings;
