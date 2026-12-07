
import { config } from '../config.js';

const comandos = {
  menu: async ({ sock, jid }) => {
    const menu = `╭━━━〔 🃏 ${config.nome} 〕━━━╮
┃ 👑 Dono: ${config.dono}
┃ ⚡ Versão: ${config.versao}
┃ 💬 Prefixo: ${config.prefixo}
┃
┃ ━━━〔 INFORMAÇÕES 〕━━━
┃ -menu
┃ -ping
┃ -dono
┃
┃ ━━━〔 EM BREVE 〕━━━
┃ -antilink
┃ -casal
┃ -namorar
┃ -metadinha
┃ -perfil
┃ -rank
┃
╰━━━━━━━━━━━━━━━━━━━━╯
💜 O império está começando...`;

    await sock.sendMessage(jid, { text: menu });
  },

  ping: async ({ sock, jid }) => {
    await sock.sendMessage(jid, {
      text: '🏓 Pong! JOKER IMPERADOR está respondendo. 💜'
    });
  },

  dono: async ({ sock, jid }) => {
    await sock.sendMessage(jid, {
      text: `👑 Dono oficial: ${config.dono}\n🃏 ${config.nome}`
    });
  },
};

export async function executarComando(context) {
  const acao = comandos[context.comando];
  if (!acao) return;
  await acao(context);
  }
  
