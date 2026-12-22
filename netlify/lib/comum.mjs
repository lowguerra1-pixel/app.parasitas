// Partilhado pelas funções do site do Protocolo (checkout + área de membros).
import Stripe from "stripe";
import crypto from "node:crypto";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_missing");
export const FUNIL = "PROTOCOLO";
export const PRODUTO = "protocolo_9dias"; // ID do produto no Stripe (preço 19 €)

// O checkout também é servido no domínio do funil (cópia estática no repositório pdi), que chama esta API.
const ORIGENS = [/^https:\/\/protocolodesinflamacao\.acederonline\.site$/, /^https:\/\/[a-z0-9-]+--protocolodesinflamacao\.netlify\.app$/, /^https:\/\/protocolodesinflamacao\.netlify\.app$/];
export function cors(req) {
  const o = req.headers.get("origin") || "";
  return ORIGENS.some((r) => r.test(o))
    ? { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" }
    : {};
}

export const json = (status, body, cookies = [], extra = {}) => {
  const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store", ...extra });
  for (const c of cookies) headers.append("Set-Cookie", c);
  return new Response(JSON.stringify(body), { status, headers });
};

export const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------- sessão da área de membros (cookie assinado, sem base de dados) ----------
// A chave de assinatura deriva da chave secreta do Stripe: não há outra variável para configurar.
const chave = () => crypto.createHash("sha256").update("acesso-protocolo:" + (process.env.STRIPE_SECRET_KEY || "")).digest();
const COOKIE = "prot_acesso";
const DIAS = 400;

export function cookieSessao(email) {
  const exp = Math.floor(Date.now() / 1000) + DIAS * 86400;
  const dados = Buffer.from(JSON.stringify({ e: email, x: exp })).toString("base64url");
  const sig = crypto.createHmac("sha256", chave()).update(dados).digest("base64url");
  return `${COOKIE}=${dados}.${sig}; Max-Age=${DIAS * 86400}; Path=/; Secure; HttpOnly; SameSite=Lax`;
}
export const cookieSair = () => `${COOKIE}=; Max-Age=0; Path=/; Secure; HttpOnly; SameSite=Lax`;

export function lerSessao(req) {
  const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|; )" + COOKIE + "=([^;]+)"));
  if (!m) return null;
  const [dados, sig] = m[1].split(".");
  if (!dados || !sig) return null;
  const certa = crypto.createHmac("sha256", chave()).update(dados).digest("base64url");
  const a = Buffer.from(sig), b = Buffer.from(certa);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const s = JSON.parse(Buffer.from(dados, "base64url").toString());
    return s.x > Date.now() / 1000 && EMAIL_OK.test(s.e) ? s.e : null;
  } catch { return null; }
}

// ---------- quem comprou ----------
async function naoReembolsado(pi) {
  const ch = pi.latest_charge;
  if (!ch) return true;
  const c = typeof ch === "string" ? await stripe.charges.retrieve(ch) : ch;
  return !c.refunded && !c.disputed;
}

export const pagamentoValido = (pi) => pi && pi.status === "succeeded" && pi.metadata?.funil === FUNIL;

/** O e-mail tem uma compra paga (e não reembolsada) do Protocolo? */
export async function comprou(email) {
  const q = `status:'succeeded' AND metadata['funil']:'${FUNIL}' AND metadata['email']:'${email.replace(/'/g, "\\'")}'`;
  const r = await stripe.paymentIntents.search({ query: q, limit: 10, expand: ["data.latest_charge"] });
  for (const pi of r.data) if (await naoReembolsado(pi)) return true;
  return false;
}

/** Logo a seguir à compra a pesquisa do Stripe ainda pode não ter o pagamento: confirma pelo ID. */
// Exige o client_secret (só quem pagou o tem, vem no endereço de retorno do Stripe).
export async function emailDoPagamento(segredo) {
  const m = String(segredo || "").match(/^(pi_[A-Za-z0-9]+)_secret_[A-Za-z0-9]+$/);
  if (!m) return null;
  const pi = await stripe.paymentIntents.retrieve(m[1], { expand: ["latest_charge"] });
  if (pi.client_secret !== segredo) return null;
  if (!pagamentoValido(pi) || !(await naoReembolsado(pi))) return null;
  return (pi.metadata.email || "").toLowerCase() || null;
}
