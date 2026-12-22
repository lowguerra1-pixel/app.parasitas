// Checkout do Protocolo: 19 € (preço vem do produto no Stripe), só o front, sem order bumps.
// MB WAY tem 5% de desconto (o checkout mostra o mesmo total). Os e-mails de entrega saem do webhook
// do app (funil = "PROTOCOLO"), que também envia o Purchase pela API de Conversões.
import { stripe, json as jsonBase, cors, EMAIL_OK, FUNIL, PRODUTO } from "../lib/comum.mjs";

// Têm de bater com checkout/index.html (Apple Pay e Google Pay entram pelo "card").
const METODOS = ["card", "mb_way", "multibanco", "paypal"];

let cache = null;
async function produto() {
  if (cache) return cache;
  const p = await stripe.products.retrieve(PRODUTO, { expand: ["default_price"] });
  cache = { nome: p.name, valor: p.default_price.unit_amount };
  return cache;
}

// Dados do navegador para a API de Conversões da Meta.
const FBP = /^fb\.\d\.\d+\.\d+$/;
const FBC = /^fb\.\d\.\d+\.[\w-]{10,400}$/;
const VID = /^[a-z0-9-]{8,64}$/i;
function navegador(req, d) {
  const h = (k) => req.headers.get(k) || "";
  const ip = (h("x-nf-client-connection-ip") || h("x-forwarded-for").split(",")[0]).trim();
  let url = "";
  try { const u = new URL(String(d.url || "")); url = u.origin + u.pathname; } catch {}
  return {
    fbp: FBP.test(String(d.fbp || "")) ? String(d.fbp) : "",
    fbc: FBC.test(String(d.fbc || "")) ? String(d.fbc) : "",
    vid: VID.test(String(d.vid || "")) ? String(d.vid) : "",
    ip: /^[0-9a-f.:]{3,45}$/i.test(ip) ? ip : "",
    ua: h("user-agent").slice(0, 490),
    url: url.slice(0, 200),
  };
}

export default async (req) => {
  const json = (status, body) => jsonBase(status, body, [], cors(req));
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
  if (req.method === "GET") {
    try {
      const p = await produto();
      return json(200, { publishableKey: process.env.STRIPE_PUBLISHABLE_KEY, produto: p });
    } catch (e) {
      console.error(e);
      // tipo do erro do Stripe (sem dados sensíveis), para diagnóstico
      const motivo = !process.env.STRIPE_SECRET_KEY ? "sem_STRIPE_SECRET_KEY" : (e && (e.type || e.code)) || "desconhecido";
      return json(500, { erro: "Não foi possível carregar o produto.", motivo });
    }
  }
  if (req.method !== "POST") return json(405, { erro: "Método não permitido" });

  let d;
  try { d = await req.json(); } catch { return json(400, { erro: "Pedido inválido" }); }
  const email = String(d.email || "").trim().toLowerCase();
  const nome = String(d.nome || "").trim().slice(0, 120);
  if (!EMAIL_OK.test(email)) return json(400, { erro: "Indica um e-mail válido." });
  if (nome.length < 2) return json(400, { erro: "Indica o teu nome." });

  try {
    const p = await produto();
    const mbway = String(d.metodo || "") === "mb_way";
    const desconto = mbway ? Math.round(p.valor * 0.05) : 0;
    const total = p.valor - desconto;

    const existentes = await stripe.customers.list({ email, limit: 1 });
    const cliente = existentes.data[0] || (await stripe.customers.create({ email, name: nome }));

    const pi = await stripe.paymentIntents.create({
      amount: total,
      currency: "eur",
      customer: cliente.id,
      receipt_email: email,
      payment_method_types: METODOS,
      description: p.nome + (desconto ? " (−5% MB WAY)" : ""),
      metadata: {
        funil: FUNIL,
        etapa: "principal",
        mercado: "pt",
        produtos: PRODUTO,
        email,
        nome,
        metodo: mbway ? "mb_way" : String(d.metodo || "").slice(0, 20),
        desconto_mbway: desconto ? String(desconto) : "",
        utm: String(d.utm || "").slice(0, 450),
        ...navegador(req, d),
      },
    });
    return json(200, { clientSecret: pi.client_secret, total });
  } catch (e) {
    console.error(e);
    return json(500, { erro: "Não foi possível iniciar o pagamento. Tenta novamente." });
  }
};

export const config = { path: "/api/pagamento" };
