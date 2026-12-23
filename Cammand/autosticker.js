const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../database_autosticker.json');

function loadState() {
  try {
    if (!fs.existsSync(DB_PATH)) return { enabled: false };
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    return { enabled: false };
  }
}

function saveState(state) {
  fs.writeFileSync(DB_PATH, JSON.stringify(state, null, 2));
}

// Command handler: .autosticker on / off / status
async function autostickerCommand(sock, msg, args = []) {
  const from = msg.key.remoteJid;
  const sub = (args[0] || '').toLowerCase();
  const state = loadState();

  if (sub === 'on') {
    state.enabled = true;
    saveState(state);
    return sock.sendMessage(
      from,
      { text: 'Auto sticker reply ON ho gaya.' },
      { quoted: msg }
    );
  }

  if (sub === 'off') {
    state.enabled = false;
    saveState(state);
    return sock.sendMessage(
      from,
      { text: 'Auto sticker reply OFF ho gaya.' },
      { quoted: msg }
    );
  }

  return sock.sendMessage(
    from,
    {
      text: `Auto sticker abhi: ${state.enabled ? 'ON' : 'OFF'}\nUse: .autosticker on | .autosticker off`
    },
    { quoted: msg }
  );
}

// Reply listener: jab koi message aaye aur auto sticker ON ho
async function handleAutoStickerReply(sock, msg, makeStickerBuffer) {
  if (!msg?.message || msg.key?.fromMe) return;
  const state = loadState();
  if (!state.enabled) return;

  const from = msg.key.remoteJid;
  const text =
    msg.message.conversation ||
    msg.message.extendedTextMessage?.text ||
    '';

  // Agar user ne khud command type ki hai to skip
  if (/^[.!#/]?\s*autosticker\b/i.test(text.trim())) return;

  // Apne bot ka existing sticker buffer/helper function yahan pass karo
  if (typeof makeStickerBuffer === 'function') {
    const stickerBuf = await makeStickerBuffer(msg);
    if (stickerBuf) {
      await sock.sendMessage(from, { sticker: stickerBuf }, { quoted: msg });
    }
  }
}

module.exports = { autostickerCommand, handleAutoStickerReply };
