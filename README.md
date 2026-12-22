# App do Protocolo de Desparasitação em 9 Dias

- `/`: entrada com o e-mail da compra
- `/area/`: app do cliente (9 dias, bebida, guias, lista de compras, evolução e apoio)
- `/checkout/` e `/obrigado/`: pagamento pelo Stripe
- `netlify/lib/conteudo.mjs`: todos os textos do app. Só são enviados a quem tem sessão.

Variáveis no Netlify: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY` e, opcional, `SUPORTE_WHATSAPP` (com indicativo, ex.: 351912345678).

O repositório contém o conteúdo pago: deve estar privado no GitHub.
