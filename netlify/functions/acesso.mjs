// Área de membros: entra-se só com o e-mail da compra (sem palavra-passe).
//   POST /api/acesso  {email}    → confirma no Stripe que esse e-mail pagou o Protocolo e abre a sessão
//   POST /api/acesso  {segredo}  → (página de obrigado) abre a sessão logo a seguir ao pagamento
//   GET  /api/acesso             → conteúdo do app, se a sessão for válida
//   DELETE /api/acesso           → terminar sessão
import { json, EMAIL_OK, cookieSessao, cookieSair, lerSessao, comprou, emailDoPagamento } from "../lib/comum.mjs";
import { CONTEUDO, SUPORTE_WHATSAPP } from "../lib/conteudo.mjs";

export default async (req) => {
  try {
    if (req.method === "GET") {
      const email = lerSessao(req);
      if (!email) return json(401, { erro: "Sessão terminada. Entra com o teu e-mail." });
      const wa = process.env.SUPORTE_WHATSAPP || SUPORTE_WHATSAPP;
      return json(200, { email, conteudo: CONTEUDO, whatsapp: wa ? String(wa).replace(/\D/g, "") : "" });
    }
    if (req.method === "DELETE") return json(200, { ok: true }, [cookieSair()]);
    if (req.method !== "POST") return json(405, { erro: "Método não permitido" });

    let d;
    try { d = await req.json(); } catch { return json(400, { erro: "Pedido inválido" }); }

    if (d.segredo) {
      const email = await emailDoPagamento(d.segredo);
      if (!email) return json(403, { erro: "Pagamento ainda não confirmado." });
      return json(200, { ok: true, email }, [cookieSessao(email)]);
    }

    const email = String(d.email || "").trim().toLowerCase();
    if (!EMAIL_OK.test(email)) return json(400, { erro: "Escreve um e-mail válido." });
    if (!(await comprou(email))) {
      return json(403, {
        erro: "Não encontrámos nenhuma compra com este e-mail. Confirma se é o mesmo e-mail que usaste no pagamento. Se pagaste por Multibanco, o acesso fica ativo assim que o pagamento for confirmado.",
      });
    }
    return json(200, { ok: true, email }, [cookieSessao(email)]);
  } catch (e) {
    console.error(e);
    return json(500, { erro: "Ocorreu um erro. Tenta novamente daqui a pouco." });
  }
};

export const config = { path: "/api/acesso" };
