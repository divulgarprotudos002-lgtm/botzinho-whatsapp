# JOKER IMPERADOR 🃏💜

Bot inicial de WhatsApp com prefixo `-`.

- Nome: JOKER IMPERADOR
- Dono configurado: ♡VŮŁĞØ~JÊFF♧🥴♡
- Comandos: `-menu`, `-ping`, `-dono`
- Requer Node.js 20 ou superior.

## Teste local

1. Instale Node.js 20+.
2. No terminal, dentro desta pasta, execute `npm install`.
3. Execute `npm start`.
4. Escaneie o QR exibido no terminal usando WhatsApp > Aparelhos conectados > Conectar aparelho.
5. Envie `-menu` para o número conectado ou em um grupo onde o bot esteja.

## Publicar no Railway

Envie estes arquivos para um repositório GitHub e conecte o repositório ao Railway. Configure armazenamento persistente montado em `/app/auth_info` antes de usar em produção, e ajuste o caminho de autenticação no código para `/app/auth_info` caso use esse ponto de montagem. Não publique nem compartilhe a pasta `auth_info`: ela contém a sessão privada do WhatsApp.

## Segurança e observações

Baileys é uma biblioteca comunitária não oficial, não é afiliada ao WhatsApp e pode sofrer alterações ou restrições. Use com responsabilidade, sem spam ou mensagens em massa. Para uso empresarial, avalie a Plataforma/API oficial do WhatsApp Business.
