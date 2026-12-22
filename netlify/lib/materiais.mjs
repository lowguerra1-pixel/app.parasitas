// O que aparece na área de membros. Para publicar um material, preenche o "url" (link do PDF,
// do vídeo ou da página) e faz deploy. Sem url, o cartão aparece como "Disponível em breve".
// Os ficheiros podem ir para a pasta /conteudo do site (url: "/conteudo/nome.pdf") ou para um link externo.

export const SUPORTE_WHATSAPP = ""; // número com indicativo, ex.: "351912345678" (ou variável SUPORTE_WHATSAPP no Netlify)

export const MATERIAIS = [
  {
    grupo: "O teu protocolo",
    itens: [
      { titulo: "Protocolo completo de 9 dias", desc: "O passo a passo dia a dia, com a bebida caseira de 2 ingredientes.", icone: "🌿", url: "" },
      { titulo: "Plano alimentar anti-inflamatório de suporte", desc: "O que comer durante os 9 dias para apoiar o protocolo.", icone: "🥗", url: "" },
      { titulo: "Guia de manutenção", desc: "Como manter os cuidados depois dos 9 dias.", icone: "🛡️", url: "" },
    ],
  },
  {
    grupo: "Os teus 6 bónus",
    itens: [
      { titulo: "Guia da Mobilidade Diária", desc: "Movimentos simples para o dia a dia.", icone: "🚶", url: "" },
      { titulo: "Alimentos que Ajudam e Alimentos que Atrapalham", desc: "Uma lista clara para as tuas compras e refeições.", icone: "🍎", url: "" },
      { titulo: "Sono Reparador Depois dos 50", desc: "Hábitos para dormir melhor a noite toda.", icone: "🌙", url: "" },
      { titulo: "Rotina Anti-Rigidez Matinal", desc: "Uma rotina curta para começar o dia.", icone: "☀️", url: "" },
      { titulo: "Lista de Compras Inteligente", desc: "Tudo o que precisas, numa só lista.", icone: "🛒", url: "" },
      { titulo: "Manutenção nos Próximos 90 Dias", desc: "O plano para os próximos três meses.", icone: "📅", url: "" },
    ],
  },
];
