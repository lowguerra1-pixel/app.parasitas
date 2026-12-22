// Conteúdo do app. Só é enviado a quem tem sessão válida (ver functions/acesso.mjs).
// Para mudar um texto, edita aqui e faz deploy.

export const SUPORTE_WHATSAPP = ""; // com indicativo, ex.: "351912345678" (ou variável SUPORTE_WHATSAPP no Netlify)

const bebida = {
  titulo: "Batido de gengibre e papaia",
  resumo: "Os 2 ingredientes da tua bebida diária. Só juntas água.",
  ingredientes: ["150 g de papaia madura, sem casca nem sementes (cerca de 1 chávena em cubos)", "1 colher de chá rasa de gengibre fresco ralado", "200 ml de água fresca"],
  passos: ["Lava bem a papaia e o gengibre antes de os cortares.", "Corta a papaia em cubos e rala o gengibre.", "Tritura tudo com a água durante cerca de 1 minuto.", "Bebe logo a seguir, com o pequeno-almoço."],
  notas: ["Nos dias 1 e 2, usa só meia colher de chá de gengibre, para te habituares ao sabor.", "Se arder no estômago, reduz o gengibre ou para de o usar.", "Uma vez por dia chega. Beber mais não traz vantagem.", "Se não tens liquidificadora, esmaga a papaia com um garfo e mistura."],
  cuidados: "Fala com o teu médico ou farmacêutico antes de beberes se tomas anticoagulantes ou medicação para a diabetes ou para a tensão, se tens pedras na vesícula, refluxo ou úlcera, se vais ser operado ou operada, ou se estás grávida. Não bebas se tens alergia à papaia, ao gengibre ou ao látex. Se tens diabetes, conta a papaia como uma das tuas peças de fruta."
};

const antes = [
  "Este protocolo organiza hábitos de alimentação, movimento e descanso. Não é um tratamento médico e não garante resultados.",
  "Não elimina uma infeção por parasitas. Se suspeitas de uma, pede uma consulta: só um médico, com análises, a pode confirmar e receitar o tratamento certo.",
  "Não pares nem alteres nenhum medicamento por causa do protocolo.",
  "Se tens uma doença diagnosticada, tomas medicação todos os dias ou tens alergias, mostra o plano ao teu médico ou farmacêutico antes do Dia 1.",
  "Interrompe o plano se sentires dor forte, tonturas, falta de ar ou qualquer reação estranha."
];

const sinais = ["Sangue nas fezes ou fezes muito escuras", "Perda de peso sem explicação", "Febre, ou diarreia que dura mais de 3 dias", "Uma articulação muito inchada, vermelha e quente", "Dor que te acorda todas as noites ou que piora de semana para semana", "Cansaço forte que não melhora com descanso"];

const d = (n, titulo, ideia, pa, al, la, ja, mov, noite, dica) => ({ n, titulo, ideia, refeicoes: { "Pequeno-almoço": pa, "Almoço": al, "Lanche": la, "Jantar": ja }, movimento: mov, noite, dica });
const m = (nome, min, passos) => ({ nome, min, passos });

const dias = [
  d(1, "Preparar o terreno", "Hoje não precisas de mudar tudo. Preparas a cozinha, provas a bebida e percebes como te sentes à partida.",
    "Batido do dia e 1 fatia de pão integral com ovo cozido", "Sopa de legumes, peixe grelhado, batata cozida e brócolos", "1 iogurte natural com 4 nozes", "Sopa de legumes e omelete de espinafres",
    m("Acordar o corpo, sentado", 8, ["Senta-te numa cadeira firme, com os pés no chão.", "Roda os ombros para trás, 10 vezes.", "Estica uma perna em frente e baixa devagar, 8 vezes de cada lado.", "Levanta os calcanhares e depois as pontas dos pés, 15 vezes.", "Termina com 5 respirações lentas."]),
    "Deixa a papaia lavada e a cozinha pronta para amanhã. Deita-te 15 minutos mais cedo.", "Regista hoje como te sentes. Vai servir de comparação no Dia 9."),
  d(2, "Beber mais água", "Muita gente depois dos 50 sente menos sede e acaba por beber pouco. Hoje a água é a prioridade.",
    "Batido do dia e papas de aveia com canela", "Frango estufado com cenoura e ervilhas, arroz integral e salada", "1 maçã e 1 fatia de queijo fresco", "Creme de abóbora e pescada cozida com feijão-verde",
    m("Caminhada curta", 10, ["Calça sapatos confortáveis.", "Anda 5 minutos num ritmo em que consigas conversar.", "Volta pelo mesmo caminho.", "Em casa, estica as pernas encostando as mãos à parede, 20 segundos de cada lado."]),
    "Bebe a maior parte da água até ao fim da tarde, para não teres de te levantar de noite.", "Enche uma garrafa de manhã e deixa-a à vista. Se o teu médico te limitou os líquidos, segue essa indicação."),
  d(3, "Comer com calma", "Comer depressa faz engolir ar e pode aumentar a sensação de barriga inchada. Hoje a refeição tem tempo.",
    "Batido do dia e 1 fatia de pão integral com queijo fresco", "Sardinhas ou cavala, batata-doce assada e salada de tomate", "1 pera e 6 amêndoas", "Sopa de feijão-verde e peru grelhado com curgete",
    m("Ancas e joelhos", 10, ["De pé, segura as costas de uma cadeira firme.", "Levanta um joelho até onde for confortável, 10 vezes de cada lado.", "Leva a perna para o lado e volta, 8 vezes de cada lado.", "Senta-te e levanta-te da cadeira devagar, 6 vezes.", "Se um movimento doer, faz mais pequeno ou salta-o."]),
    "Janta pelo menos 2 horas antes de te deitares.", "Pousa os talheres entre garfadas. É simples e obriga-te a abrandar."),
  d(4, "Mais legumes no prato", "Meio prato de legumes ao almoço e ao jantar dá-te fibra, que ajuda o intestino a funcionar.",
    "Batido do dia e ovos mexidos com tomate", "Grão com bacalhau, espinafres e cebola", "1 iogurte natural com 1 colher de sopa de linhaça moída", "Sopa de couve e salmão com brócolos",
    m("Costas mais soltas", 10, ["Senta-te na ponta da cadeira, com as costas direitas.", "Arredonda as costas e depois abre o peito, 8 vezes.", "Roda o tronco devagar para cada lado, 6 vezes.", "Inclina-te para o lado com o braço levantado, 6 vezes de cada lado.", "Descansa e respira fundo 5 vezes."]),
    "Uma hora antes de dormir, baixa as luzes e desliga o telejornal.", "Se não comes muita fibra, aumenta aos poucos e bebe água. De repente, pode dar gases."),
  d(5, "A meio do caminho", "Chegaste a metade. Hoje repetes o que correu bem e simplificas o que te custou.",
    "Batido do dia e papas de aveia com maçã", "Peru no forno com abóbora e arroz integral", "1 laranja e 4 nozes", "Sopa de lentilhas e salada com ovo cozido",
    m("Caminhada com pausas", 12, ["Anda 4 minutos em ritmo calmo.", "Anda 4 minutos um pouco mais depressa, sem ficares sem fôlego.", "Volta ao ritmo calmo durante 4 minutos.", "Se precisares, senta-te a meio."]),
    "Escreve num papel o que te preocupa e deixa-o fora do quarto.", "Falhaste algum dia? Continua a partir de hoje. Não precisas de recomeçar."),
  d(6, "Menos açúcar, mesmo sabor", "Não tens de cortar tudo. Escolhe uma coisa doce do teu dia e troca-a.",
    "Batido do dia e 1 fatia de pão integral com abacate", "Pescada no forno com tomate e cebola, batata cozida e couve", "1 iogurte natural com canela", "Creme de cenoura e frango desfiado com legumes salteados",
    m("Força suave", 10, ["Apoia as mãos na parede e aproxima o peito, 8 vezes.", "Senta-te e levanta-te da cadeira, 8 vezes.", "Aperta uma toalha enrolada nas mãos, 10 vezes.", "Levanta os calcanhares agarrado a uma cadeira, 12 vezes."]),
    "Troca o doce da noite por uma infusão morna de camomila ou cidreira, sem açúcar.", "Reduz o açúcar do café aos poucos. Ao fim de alguns dias, o paladar habitua-se."),
  d(7, "Dormir melhor", "Uma noite mal dormida faz o corpo parecer mais pesado e a dor mais difícil de suportar. Hoje cuidas da noite logo de manhã.",
    "Batido do dia e ovo escalfado com pão integral", "Feijão com legumes, arroz integral e salada de alface", "1 maçã assada com canela", "Sopa de alho-francês e dourada grelhada com espinafres",
    m("Luz e passos", 15, ["Sai de casa de manhã, para apanhares luz natural.", "Anda 10 a 15 minutos ao teu ritmo.", "Repara em 3 coisas bonitas pelo caminho.", "Ao chegar, estica os braços para cima e respira fundo."]),
    "Quarto escuro, fresco e sem telemóvel. Deita-te e levanta-te à mesma hora que ontem.", "Evita café, chá preto e bebidas de cola depois do almoço."),
  d(8, "Cozinha segura", "Lavar, separar e cozinhar bem é a melhor forma de evitares doenças transmitidas pelos alimentos, incluindo as causadas por parasitas.",
    "Batido do dia e papas de aveia com pera", "Frango grelhado com quinoa ou arroz, cenoura e brócolos", "1 kiwi e 6 amêndoas", "Caldo verde sem chouriço e omelete de cogumelos",
    m("Equilíbrio", 10, ["Fica de pé junto a uma bancada, com uma mão apoiada.", "Coloca um pé à frente do outro e segura 15 segundos. Troca.", "Levanta um pé do chão durante 10 segundos. Troca.", "Repete 3 vezes, sempre com apoio por perto."]),
    "Lê o Guia de Manutenção e escolhe um cuidado para adotares esta semana.", "Lava as mãos com sabão durante 20 segundos antes de cozinhares."),
  d(9, "O teu próximo passo", "É o último dia do plano e o primeiro da tua rotina. Hoje escolhes o que queres manter.",
    "Batido do dia e o pequeno-almoço de que mais gostaste", "Salmão ou cavala com batata-doce e salada", "1 iogurte natural com fruta", "Sopa de legumes e o jantar de que mais gostaste",
    m("A tua sequência preferida", 12, ["Escolhe os 3 movimentos que te souberam melhor.", "Faz cada um durante 3 minutos.", "Termina a andar pela casa durante 3 minutos."]),
    "Regista como te sentes e compara com o Dia 1, no separador Evolução.", "Abre o plano dos próximos 90 dias e escolhe só 2 hábitos para continuares.")
];

const compras = [
  { grupo: "Fruta", itens: ["2 papaias maduras (compra a segunda a meio da semana)", "3 maçãs", "2 peras", "1 laranja", "1 kiwi", "1 abacate", "1 limão"] },
  { grupo: "Legumes", itens: ["1 raiz pequena de gengibre fresco", "Brócolos", "Espinafres", "Cenouras", "Curgete", "Abóbora", "Couve", "Alface", "Tomate", "Feijão-verde", "Alho-francês", "Cogumelos", "Cebolas e alho", "Batata e batata-doce"] },
  { grupo: "Peixe, carne e ovos", itens: ["Pescada", "Sardinha ou cavala", "Salmão", "Dourada", "Bacalhau", "Peito de frango", "Peito de peru", "1 dúzia de ovos"] },
  { grupo: "Mercearia", itens: ["Pão integral", "Flocos de aveia", "Arroz integral", "Grão", "Feijão", "Lentilhas", "Ervilhas", "Azeite", "Nozes e amêndoas sem sal", "Linhaça moída", "Canela", "Camomila ou cidreira"] },
  { grupo: "Frio", itens: ["Iogurtes naturais sem açúcar", "Queijo fresco"] }
];

const s = (t, p, l, passos) => ({ t, p, l, passos });
const guias = [
  { id: "plano-alimentar", grupo: "O teu protocolo", icone: "🥗", titulo: "Plano Alimentar de Suporte", desc: "Como montar o prato e trocar refeições.", seccoes: [
    s("Como montar o prato", "Não precisas de pesar nada. Usa o prato como medida.", ["Metade: legumes ou salada", "Um quarto: peixe, ovos, carne branca ou leguminosas", "Um quarto: batata, arroz integral, massa integral ou pão", "1 colher de sopa de azeite para temperar"]),
    s("Trocas que podes fazer", "Se não gostas de um alimento ou não o tens em casa, troca dentro do mesmo grupo.", ["Peixe: pescada, sardinha, cavala, dourada ou salmão", "Leguminosas: grão, feijão, lentilhas ou ervilhas", "Legumes: os da época, frescos ou congelados sem molho", "Lanche: 1 peça de fruta com frutos secos ou iogurte natural"]),
    s("Se ficas com a barriga inchada", "Alguns alimentos saudáveis também podem dar gases. Observa o que te acontece.", ["Demolha e enxagua bem o feijão e o grão", "Começa por porções pequenas de couve e brócolos", "Evita bebidas com gás durante as refeições", "Se o leite te cai mal, experimenta sem lactose"]),
    s("Se tens uma condição de saúde", "Diabetes, doença dos rins, problemas da tiroide ou alergias podem exigir outras quantidades. Leva este plano ao teu médico ou nutricionista antes de o seguires.")
  ] },
  { id: "manutencao", grupo: "O teu protocolo", icone: "🛡️", titulo: "Guia de Manutenção contra Parasitas", desc: "Cuidados do dia a dia para prevenir contágios.", seccoes: [
    s("O essencial", "A prevenção faz-se sobretudo com higiene e com alimentos bem cozinhados. Estes cuidados reduzem o risco, mas não tratam uma infeção que já exista."),
    s("Mãos", null, ["Lava com água e sabão durante 20 segundos antes de cozinhares e de comeres", "Lava também depois da casa de banho, de mexeres na terra e de tocares em animais", "Mantém as unhas curtas"]),
    s("Fruta e legumes", null, ["Lava em água corrente, mesmo o que vais descascar", "Lava a alface folha a folha", "Seca com um pano limpo ou papel de cozinha"]),
    s("Carne e peixe", null, ["Cozinha a carne até deixar de estar rosada no centro. Com termómetro, 75 °C", "Cozinha o peixe até ficar opaco e se separar em lascas", "Se queres comer peixe cru ou marinado, congela-o primeiro a -20 °C durante 7 dias", "Usa uma tábua para alimentos crus e outra para os que já estão prontos"]),
    s("Água, jardim e animais", null, ["Não bebas água de poços ou nascentes que não seja controlada", "Usa luvas para mexeres na terra", "Segue o plano de desparasitação dos teus animais indicado pelo veterinário", "Limpa a caixa do gato todos os dias, com luvas"]),
    s("Quando pedir uma consulta", "Fala com o médico se tens diarreia que não passa, comichão na zona do ânus, vês algo estranho nas fezes ou emagreceste sem motivo. O diagnóstico faz-se com análises. Não tomes desparasitantes por tua conta.")
  ] },
  { id: "mobilidade", grupo: "Os teus 6 bónus", icone: "🚶", titulo: "Guia da Mobilidade Diária", desc: "Movimentos suaves para fazeres em casa.", seccoes: [
    s("Antes de começares", "O movimento deve ser confortável. Um ligeiro esforço é normal, dor aguda não. Usa uma cadeira firme, encostada à parede, e calçado que não escorregue."),
    s("Sequência de 10 minutos", null, null, ["Marcha no lugar, com apoio: 1 minuto", "Rodar os ombros para trás: 10 vezes", "Esticar a perna, sentado: 8 vezes de cada lado", "Sentar e levantar da cadeira: 6 vezes", "Levantar os calcanhares: 12 vezes", "Abrir a perna para o lado, com apoio: 8 vezes de cada lado", "Rodar o tronco, sentado: 6 vezes para cada lado", "Respirar fundo: 5 vezes"]),
    s("Nos dias mais difíceis", "Faz só a parte sentada, com movimentos pequenos. Três minutos também contam."),
    s("Movimento escondido no dia", null, ["Levanta-te a cada hora, nem que seja para ires buscar água", "Fala ao telefone a andar", "Desce uma paragem de autocarro antes", "Rega as plantas em duas voltas em vez de uma"]),
    s("Quando parar", "Para e pede ajuda se sentires dor no peito, falta de ar, tonturas ou uma dor forte e repentina.")
  ] },
  { id: "alimentos", grupo: "Os teus 6 bónus", icone: "🥦", titulo: "Alimentos que Ajudam e Alimentos que Atrapalham", desc: "Uma consulta rápida antes de comer.", seccoes: [
    s("Para comer mais vezes", null, ["Legumes e fruta de várias cores", "Peixe gordo, como sardinha, cavala e salmão, 2 vezes por semana", "Feijão, grão e lentilhas", "Azeite, nozes e amêndoas sem sal", "Aveia, arroz integral e pão integral", "Iogurte natural sem açúcar"]),
    s("Para comer menos vezes", null, ["Fiambre, chouriço, salsichas e outras carnes processadas", "Refrigerantes e sumos de pacote", "Bolos, bolachas e doces", "Fritos", "Refeições prontas muito salgadas", "Bebidas alcoólicas"]),
    s("Trocas simples", null, ["Refrigerante por água com rodelas de limão", "Fiambre por ovo cozido ou queijo fresco", "Batata frita por batata assada no forno", "Bolachas por 1 peça de fruta com nozes", "Sal a mais por alho, limão e ervas aromáticas"]),
    s("Nenhum alimento faz tudo sozinho", "O que conta é o conjunto da semana. Um jantar de festa não estraga o teu trabalho, e um alimento saudável não compensa todos os outros.")
  ] },
  { id: "sono", grupo: "Os teus 6 bónus", icone: "🌙", titulo: "Sono Reparador Depois dos 50", desc: "Uma rotina simples para a noite.", seccoes: [
    s("O que muda com a idade", "É comum adormecer mais cedo, acordar mais vezes e ter o sono mais leve. Mesmo assim, uma boa rotina pode ajudar-te a descansar melhor."),
    s("A última hora do dia", null, null, ["60 minutos antes: baixa as luzes e desliga a televisão", "45 minutos antes: prepara a roupa e o que precisas para amanhã", "30 minutos antes: banho morno ou leitura calma", "10 minutos antes: 5 respirações lentas, a soltar o ar devagar", "Deita-te sempre a uma hora parecida"]),
    s("Se te dói o corpo na cama", null, ["De lado: põe uma almofada entre os joelhos", "De costas: põe uma almofada por baixo dos joelhos", "Muda de posição devagar, sem torcer as costas"]),
    s("Se acordas a meio da noite", "Não olhes para as horas. Se ao fim de cerca de 20 minutos continuas com os olhos abertos, levanta-te, faz algo calmo com pouca luz e volta quando tiveres sono."),
    s("Fala com o médico se", null, ["Ressonas muito alto ou paras de respirar a dormir", "Dormes mal há mais de 3 meses", "Precisas de comprimidos para dormir quase todas as noites"])
  ] },
  { id: "manha", grupo: "Os teus 6 bónus", icone: "🌅", titulo: "Rotina Anti-Rigidez Matinal", desc: "7 minutos para começares o dia.", seccoes: [
    s("Ainda na cama: 3 minutos", null, null, ["Roda os pés, 10 vezes para cada lado", "Dobra e estica um joelho de cada vez, 8 vezes", "Abre e fecha as mãos, 15 vezes", "Vira-te de lado e senta-te com a ajuda dos braços"]),
    s("Sentado na beira da cama: 2 minutos", null, null, ["Espera uns segundos antes de te levantares, para evitares tonturas", "Roda os ombros, 10 vezes", "Estica uma perna de cada vez, 6 vezes"]),
    s("De pé, com apoio: 2 minutos", null, null, ["Levanta os calcanhares, 10 vezes", "Marcha no lugar, 30 segundos", "Estica os braços para cima e respira fundo, 3 vezes"]),
    s("Ajuda extra", "Um duche morno pode dar conforto. Se a rigidez dura mais de 30 minutos quase todas as manhãs, conta ao teu médico, porque merece ser avaliada.")
  ] },
  { id: "compras", grupo: "Os teus 6 bónus", icone: "🛒", titulo: "Lista de Compras Inteligente", desc: "Tudo para os 9 dias. Toca para riscares.", tipo: "compras", seccoes: [
    s("Antes de saíres de casa", "Vê o que já tens e risca da lista. As quantidades são para uma pessoa. Se cozinhas para mais, aumenta."),
    s("Para gastares menos", null, ["Compra legumes e peixe congelados sem molho", "Escolhe fruta da época", "Usa leguminosas em lata ou frasco e passa-as por água", "Compra peixe e carne em duas vezes, para ficarem frescos"])
  ] },
  { id: "90-dias", grupo: "Os teus 6 bónus", icone: "📅", titulo: "Manutenção nos Próximos 90 Dias", desc: "Um hábito de cada vez, durante 3 meses.", tipo: "noventa", seccoes: [
    s("Como usar este plano", "Cada mês tem uma prioridade e 4 metas. Marca as que já fazes. Se um mês correr mal, repete-o sem pressa."),
    s("E a bebida?", "Se gostas do batido e te cai bem, podes bebê-lo 2 ou 3 vezes por semana, no lugar de uma peça de fruta. Não é obrigatório.")
  ] }
];
const noventa = [
  { mes: "Dias 10 a 30: manter o básico", metas: ["Andar 10 minutos, 5 dias por semana", "Beber água ao longo do dia", "Comer sopa ou legumes ao almoço e ao jantar", "Deitar-me a uma hora parecida todos os dias"] },
  { mes: "Dias 31 a 60: ganhar força", metas: ["Andar 20 minutos, 5 dias por semana", "Fazer a sequência de mobilidade 3 vezes por semana", "Comer peixe 2 vezes por semana", "Trocar os refrigerantes por água"] },
  { mes: "Dias 61 a 90: tornar a rotina minha", metas: ["Andar 30 minutos na maioria dos dias", "Planear as refeições ao domingo", "Marcar a minha consulta de rotina", "Escolher uma atividade de que gosto e fazê-la com alguém"] }
];
const faq = [
  ["E se falhar um dia?", "Continua no dia seguinte, a partir de onde ficaste. Não precisas de recomeçar."],
  ["Posso fazer os dias por outra ordem?", "Podes abrir qualquer dia. Mesmo assim, aconselhamos a ordem, porque começa com passos mais leves."],
  ["Não gosto de papaia. O que faço?", "Usa 150 g de manga ou de pera madura. Os cuidados com o gengibre são os mesmos."],
  ["Não posso beber gengibre. Posso fazer o resto?", "Sim. Faz o batido só com a fruta e segue as refeições, o movimento e a rotina da noite."],
  ["Posso repetir os 9 dias?", "Sim. Em Apoio, toca em \"Recomeçar os 9 dias\"."],
  ["O que marco fica guardado?", "Sim, neste telemóvel ou computador. Se entrares noutro aparelho, tens acesso a tudo, mas as marcações começam do zero."],
  ["Quando é que o acesso termina?", "O protocolo é teu. Se o app te pedir para entrares outra vez, usa o e-mail da compra."]
];

export const CONTEUDO = { bebida, antes, sinais, dias, compras, guias, noventa, faq };
