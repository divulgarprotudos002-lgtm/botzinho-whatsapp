import 'dotenv/config';
import makeWASocket, { DisconnectReason, useMultiFileAuthState } from '@whiskeysockets/baileys';
import P from 'pino';
import qrcode from 'qrcode-terminal';
import { config } from './config.js';
import { executarComando } from './comandos/index.js';

const logger = P({ level: process.env.LOG_LEVEL || 'info' });

async function iniciarBot() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth_info');
  const sock = makeWASocket({
    auth: state,
    logger: logger.child({ level: 'silent' }),
    printQRInTerminal: false,
    markOnlineOnConnect: false,
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      console.log('\nEscaneie este QR com o WhatsApp:');
      qrcode.generate(qr, { small: true });
    }
    if (connection === 'open') {
      console.log(`\n${config.nome} conectado! ${config.tema}`);
      console.log(`Dono: ${config.dono} | Prefixo: ${config.prefixo}`);
    }
    if (connection === 'close') {
      const status = lastDisconnect?.error?.output?.statusCode;
      if (status !== DisconnectReason.loggedOut) {
        console.log('Conexão encerrada. Tentando reconectar...');
        setTimeout(iniciarBot, 3000);
      } else {
        console.log('Sessão desconectada. Apague auth_info e conecte novamente.');
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;
    for (const msg of messages) {
      try {
        if (!msg.message || msg.key.fromMe) continue;
        const jid = msg.key.remoteJid;
        if (!jid || jid === 'status@broadcast') continue;

        const texto = extrairTexto(msg.message).trim();
        if (!texto.startsWith(config.prefixo)) continue;

        const partes = texto.slice(config.prefixo.length).trim().split(/\s+/);
        const comando = (partes.shift() || '').toLowerCase();
        const args = partes;
        if (!comando) continue;

        await executarComando({ sock, msg, jid, comando, args, texto });
      } catch (erro) {
        logger.error({ erro }, 'Erro ao processar mensagem');
      }
    }
  });
}

function extrairTexto(message) {
  const m = message.ephemeralMessage?.message || message.viewOnceMessage?.message || message;
  return m.conversation
    || m.extendedTextMessage?.text
    || m.imageMessage?.caption
    || m.videoMessage?.caption
    || m.documentMessage?.caption
    || '';
}

iniciarBot().catch((erro) => {
  logger.error({ erro }, 'Não foi possível iniciar o bot');
  process.exitCode = 1;
});
