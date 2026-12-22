# Protocolo de Desparasitação em 9 Dias

Funil em página única (`index.html`), sem build nem dependências. Para publicar, basta servir esta pasta.

Tudo o que falta preencher está no bloco `CONFIG`, no início do `<script>`:

- `checkoutUrl` e `upsellUrl`: links reais de pagamento. Vazios, o checkout fica em modo de demonstração e não cobra.
- `apresentador`: nome, fotografia e cédula profissional. "Dr." só aparece com a cédula preenchida.
- `media`: áudios e vídeos. Os leitores só aparecem ao público quando há ficheiro.
- `depoimentos` e `printWhatsapp`: só testemunhos reais e autorizados.
- `links`: termos, privacidade e contactos.

Testes: `?preview=1` mostra os espaços por preencher e o botão "Saltar". `?preview=1&etapa=28` abre uma etapa. Depois do pagamento, a plataforma deve regressar a `?etapa=30` (upsell) ou `?etapa=31` (conclusão).
