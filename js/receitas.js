// As receitas do caderno, transcritas das fotos.
// Itens de lista: texto simples vira bolinha; { passo: "..." } vira o quadradinho.
// Blocos: { lista: [...] } ou { texto: [...] }, com "titulo" opcional ("modo de fazer:", "cobertura:"...).

export const CORES = {
  laranja: '#cc681a',
  vermelho: '#c8323c',
  rosa: '#d63a5a',
  pink: '#d4487f',
  roxo: '#7a46b0',
  azul: '#3d6aa8',
  verde: '#4f8a37',
  ocre: '#b07a16',
  caramelo: '#b9681f',
  avela: '#9c6232',
  marrom: '#7b4a32',
  cafe: '#5a3420',
  vinho: '#8e2c55',
  telha: '#b8452a',
};

// fotos de quem deu a receita (pelo nome que aparece em "da Roseli", "by Gabi"...)
export const PESSOAS = {
  roseli: 'img/pessoas/roseli.webp',
  rose: 'img/pessoas/rose.webp',
  tati: 'img/pessoas/tati.webp',
  juliana: 'img/pessoas/ju.webp',
};

export const CATEGORIAS = [
  { id: 'bolos', nome: 'bolos', cor: 'laranja' },
  { id: 'sobremesas', nome: 'sobremesas', cor: 'rosa' },
  { id: 'biscoitos', nome: 'biscoitos', cor: 'marrom' },
  { id: 'beliscar', nome: 'pra beliscar', cor: 'vermelho' },
  { id: 'salgados', nome: 'salgados', cor: 'verde' },
  { id: 'novas', nome: 'receitas novas', cor: 'roxo' },
];

export const RECEITAS = [
  // ───────────── bolos
  {
    id: 'leite-fervendo',
    titulo: 'bolo de leite fervendo',
    cat: 'bolos', tinta: 'azul', ponto: 'azul', desenho: 'leite',
    originais: ['leite-fervendo'],
    blocos: [
      { titulo: 'ingredientes:', lista: [
        '4 gemas',
        '4 claras em neve',
        '2 copos de açúcar',
        '2 copos de farinha de trigo',
        '1 copo de leite fervendo',
        '1 colher de sopa de fermento',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Primeiro bata as claras até ficar em ponto de neve, e depois reserve. Bata bem as gemas na batedeira junto com a farinha e o açúcar.',
        'Adicione o fermento diretamente na panela do leite fervendo, vai formar uma espuma que fará com que o bolo fique mais fofo. Depois de adicionar o fermento no leite, derrame a mistura junto do resto da massa e misture tudo muito bem com uma colher.',
      ] },
    ],
  },
  {
    id: 'dona-marynelle',
    titulo: 'bolo dona marynelle',
    cat: 'bolos', tinta: 'rosa', ponto: 'vermelho', desenho: 'marynelle',
    originais: ['dona-marynelle-gabi'],
    blocos: [
      { lista: [
        '1 xícara de margarina',
        '2 xícaras de açúcar',
        '2 ovos',
        '1 lata de creme de leite com 3 colheres de chá de limão para ficar azedo',
        '1 colher de chá de baunilha',
        '2 xícaras de farinha de trigo',
        '1 colher de chá de pó royal',
        '1/4 colher de chá de sal',
        '1/2 colher de chá de canela em pó',
        '2 colheres de sopa de açúcar mascavo',
      ] },
      { passos: [
        'bater a margarina, o açúcar e os ovos. adicionar o creme de leite azedo e a baunilha, bater levemente e depois colocar os ingredientes secos.',
        'despejar a metade da massa numa forma de buraco, espalhar a mistura de açúcar mascavo e canela, em seguida, por o resto da massa por cima.',
      ] },
    ],
  },
  {
    id: 'cenoura',
    titulo: 'bolo de cenoura',
    cat: 'bolos', tinta: 'laranja', ponto: 'vermelho', desenho: 'cenoura', estilo: 'cenoura',
    originais: ['cenoura-gabi'],
    blocos: [
      { lista: [
        '2 cenouras grandes ou 3 médias',
        '2 xícaras de farinha de trigo',
        '2 xícaras de açúcar',
        '1 xícara de óleo',
        '4 ovos inteiros',
        '1 colher de royal',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'bater no liquidificador as cenouras, os ovos, o açúcar e o óleo. Colocar numa tigela e acrescentar a farinha de trigo e o fermento.',
      ] },
      { titulo: 'cobertura:', placa: true, lista: [
        '2 colheres de toddy/nescau',
        '2 colheres de manteiga',
        '4 colheres de açúcar',
        '1 ou 2 colheres de leite/água',
      ] },
    ],
  },
  {
    id: 'chocolate',
    titulo: 'bolo de chocolate',
    cat: 'bolos', tinta: 'marrom', ponto: 'marrom', desenho: 'chocolate',
    originais: ['chocolate-gabi'],
    blocos: [
      { lista: [
        '4 xícaras de farinha de trigo',
        '2 xícaras de açúcar',
        '2 xícaras de toddy/nescau',
        { passo: 'misture bem os ingredientes secos e em seguida misture:' },
        '3 ovos inteiros',
        '1 e 1/2 xícara de óleo/margarina',
        '2 xícaras de água/leite fervendo',
        '2 colheres de pó royal',
      ] },
      { titulo: 'cobertura:', lista: [
        '2 colheres de toddy/nescau',
        '2 colheres de manteiga',
        '4 colheres de açúcar',
        '1 ou 2 colheres de leite/água',
      ] },
    ],
  },
  {
    id: 'prestigio',
    titulo: 'bolo prestígio',
    cat: 'bolos', tinta: 'cafe', ponto: 'marrom', desenho: 'prestigio',
    originais: ['prestigio'],
    blocos: [
      { lista: [
        '2 xícaras de farinha de trigo',
        '2 xícaras de açúcar',
        '3 ovos',
        '2 colheres de manteiga',
        '1 copo de leite',
        '1 colher sopa de pó royal',
        '6 colheres de nescau',
      ] },
      { titulo: 'recheio:', texto: [
        'Fazer uma calda com 3 xícaras de açúcar e 1 xícara de água, deixando em ponto grosso. Deixar esfriar e misturar 1 coco fresco ralado e 1/2 lata de leite condensado.',
      ] },
      { titulo: 'cobertura:', lista: [
        '1/2 lata de leite condensado',
        '1/2 pacote de margarina',
        '4 colheres de nescau',
        { passo: 'Bater na batedeira até dar ponto.' },
      ] },
    ],
  },
  {
    id: 'fuba',
    titulo: 'bolo de fubá da neuzinha',
    cat: 'bolos', tinta: 'ocre', ponto: 'laranja', desenho: 'fuba',
    originais: ['fuba'],
    blocos: [
      { titulo: 'bater no liquidificador:', lista: [
        '2 xícaras de leite',
        '2 xícaras de açúcar',
        '1 xícara de óleo',
        '3 ovos',
      ] },
      { titulo: 'juntar:', lista: [
        '1 xícara de fubá',
        '1/2 xícara de farinha de trigo',
        '1 colher de sopa de pó royal',
        '100 gramas de queijo ralado',
        '50 gramas de coco ralado',
      ] },
    ],
  },
  {
    id: 'mandioca',
    titulo: 'bolo de mandioca',
    cat: 'bolos', tinta: 'caramelo', ponto: 'ocre', desenho: 'mandioca',
    originais: ['mandioca'],
    blocos: [
      { lista: [
        '1/2 mandioca crua ralada',
        '1 e 1/2 xícara de açúcar',
        '50 gramas de queijo ralado',
        '3 colheres de manteiga',
        '50 gramas de coco ralado',
        '1 xícara de leite',
        '3 ovos',
        '1 pitada de sal',
        '1 colher de sopa de pó royal',
        { passo: 'Misture tudo no liquidificador.' },
      ] },
      { titulo: 'calda:', lista: [
        '3 colheres de açúcar',
        '2 colheres de água',
        { passo: 'Leve ao fogo para engrossar e despeje em cima do bolo depois de assado.' },
      ] },
    ],
  },
  {
    id: 'banana',
    titulo: 'bolo de banana',
    cat: 'bolos', tinta: 'ocre', ponto: 'caramelo', desenho: 'banana',
    originais: ['banana'],
    blocos: [
      { lista: [
        '1 xícara de açúcar',
        '2 colheres de manteiga',
        { passo: 'Misturar bem e depois juntar:' },
        '1 ovo',
        '3 xícaras de farinha de trigo',
        '1 copo de leite',
        '1 colher de sopa de pó royal',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Cortar as bananas de comprido, colocar por cima da massa, intercalar com maçã cortada em cubinhos, polvilhar com açúcar e canela e levar ao forno.',
      ] },
    ],
  },
  {
    id: 'milho-verde',
    titulo: 'bolo de milho verde',
    credito: 'da Isabel',
    cat: 'bolos', tinta: 'verde', ponto: 'ocre', desenho: 'milho',
    originais: ['milho-verde'],
    blocos: [
      { titulo: 'bater no liquidificador:', lista: [
        '3 xícaras de chá de milho, ou 3 espigas',
        '2 xícaras de chá de açúcar',
        '1 1/2 xícara de chá de leite',
        '1 vidro de leite de coco',
        '4 colheres de sopa de margarina',
        '4 colheres de sopa de trigo',
        '5 ovos',
        '1 colher de chá de pó royal, colocado por último no liquidificador e batido bem rápido',
      ] },
    ],
  },
  {
    id: 'coca-cola',
    titulo: 'bolo de coca-cola',
    credito: 'da Isabel',
    cat: 'bolos', tinta: 'vermelho', ponto: 'vermelho', desenho: 'bolo-chocolate',
    originais: ['coca-cola'],
    blocos: [
      { lista: [
        '2 xícaras de açúcar',
        '1 coca-cola 300 ml',
        '4 ovos',
        '1 xícara de nescau',
        '3 xícaras de farinha de trigo',
        '2 colheres de sopa de pó royal',
        '100 gramas de manteiga',
        'gotas de baunilha',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Bater o açúcar com a manteiga, depois as gemas, acrescente o trigo e a coca-cola. Bata um pouco, coloque o nescau e bata. Misture o royal, a baunilha e por último as claras em neve. Leve para assar em assadeira grande.',
        'Faça uma calda com 3 colheres de açúcar, 3 colheres de nescau, 1/2 xícara leite, 50 gramas de manteiga, leve ao fogo e despeje sobre o bolo.',
      ] },
    ],
  },
  {
    id: 'cuca',
    titulo: 'cuca rio verde',
    credito: 'da Juliana',
    cat: 'bolos', tinta: 'vinho', ponto: 'vinho', desenho: 'cuca',
    originais: ['cuca'],
    blocos: [
      { lista: [
        '1 fermento em pó (Fermix 11 g)',
        '1 quilo de farinha de trigo',
        '3 ovos',
        '3 colheres de margarina',
        '10 colheres de açúcar',
        '1/2 litro de leite morno',
      ] },
      { texto: [
        'Recheie a massa com frutas cristalizadas e passas, goiabada ou doce de leite.',
      ] },
      { titulo: 'cobertura:', lista: [
        'trigo, margarina, açúcar e coco ralado.',
        { passo: 'Misture todos os ingredientes, faça a quantidade que quiser contanto que fique mais enfarinhada.' },
      ] },
    ],
  },
  {
    id: 'rocambole',
    titulo: 'rocambole',
    cat: 'bolos', tinta: 'pink', ponto: 'rosa', desenho: 'rocambole',
    originais: ['rocambole'],
    blocos: [
      { lista: [
        '4 ovos',
        '4 colheres de açúcar',
        '3 colheres de farinha de trigo',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Bater as claras em neve, depois juntar as gemas e continuar batendo até ficar bem firme.',
        'Juntar o açúcar e a farinha apenas misturando com a colher.',
        'Assar em forma untada com manteiga e farinha de trigo.',
        'Desenformar bem quente em cima de um pano úmido polvilhado com açúcar.',
        'Rechear com goiabada ou doce de leite e enrolar.',
      ] },
    ],
  },
  {
    id: 'recheio-cobertura',
    titulo: 'recheio e cobertura',
    credito: 'da Roseli',
    cat: 'bolos', tinta: 'marrom', ponto: 'cafe', desenho: 'tigela',
    originais: ['recheio-cobertura'],
    blocos: [
      { titulo: 'recheio:', lista: [
        '1 lata de leite condensado cozido na pressão por 50 minutos',
        '2 latas de creme de leite gelado, sem soro.',
        '4 colheres de chocolate em pó',
        { passo: 'Misturar tudo com a pá da batedeira.' },
      ] },
      { titulo: 'cobertura:', lista: [
        '250 gramas de chocolate ao leite derretido no microondas, depois de frio, misturar com 1 lata de creme de leite sem soro.',
      ] },
    ],
  },

  // ───────────── sobremesas
  {
    id: 'brigadeirao',
    titulo: 'brigadeirão da tati',
    pessoa: 'tati',
    cat: 'sobremesas', tinta: 'cafe', ponto: 'marrom', desenho: 'brigadeirao',
    originais: ['brigadeirao'],
    blocos: [
      { titulo: 'ingredientes:', lista: [
        '1 lata de leite condensado',
        '1 lata de creme de leite',
        '1 xíc. de chocolate em pó',
        '1 colher sopa de margarina',
        '3 ovos inteiros',
        'chocolate granulado p/ enfeitar',
      ] },
      { titulo: 'modo de preparo:', texto: [
        'Coloque todos os ingredientes no liquidificador e bata bem até dobrar de volume.',
        'Coloque numa forma anel untada e leve ao micro-ondas na potência 10, de 7 a 8 min.',
        'Enfeite com o chocolate granulado.',
      ] },
    ],
  },
  {
    id: 'manjar',
    titulo: 'manjar dos deuses',
    cat: 'sobremesas', tinta: 'roxo', ponto: 'vinho', desenho: 'manjar',
    originais: ['manjar'],
    blocos: [
      { lista: [
        '1 lata de leite condensado',
        '1 lata de creme de leite sem soro',
        '1 envelope de gelatina sem sabor dissolvida em 6 colheres de água (colocando aos poucos a gelatina na água para hidratar e colocar 25 segundos no microondas sem mexer.)',
        '1 xícara de chá de leite',
        '50 gramas de coco ralado',
      ] },
      { titulo: 'calda de ameixa:', lista: [
        '1 xícara de ameixa seca',
        '1 xícara de água',
        '1 xícara de açúcar',
      ] },
      { titulo: 'calda de maracujá:', lista: [
        '1 xícara de maracujá (fruta)',
        '1 xícara de água',
        '1 xícara de açúcar',
        { passo: 'Engrossar a calda no fogo.' },
      ] },
    ],
  },
  {
    id: 'bavarouse',
    titulo: 'bavarouse de laranja',
    cat: 'sobremesas', tinta: 'laranja', ponto: 'laranja', desenho: 'laranja',
    originais: ['bavarouse'],
    blocos: [
      { lista: [
        'raspas de 4 laranjas',
        'suco de 4 laranjas',
        'suco de 1 limão',
        '150 g de açúcar',
        '15 g de gelatina sem sabor em folhas (deixadas de molho em água fria)',
        '1 litro de creme de leite fresco',
      ] },
      { nota: 'Rende 32 un.' },
    ],
  },
  {
    id: 'gelatina-carnaval',
    titulo: 'gelatina carnaval',
    arcoiris: true,
    cat: 'sobremesas', tinta: 'roxo', ponto: 'pink', desenho: 'gelatina',
    originais: ['gelatina-carnaval'],
    blocos: [
      { texto: [
        'Prepare 5 tipos de gelatina.',
        'Para cada pacotinho juntar 1 xícara de água fervendo, 1 colher de açúcar e 1 xícara de água gelada. Depois de gelada cortar em quadradinhos e misturar com a seguinte mistura:',
      ] },
      { titulo: 'bater no liquidificador:', lista: [
        '1 lata de leite condensado',
        '1 vidro de leite de coco',
        '1 pacote de gelatina sem sabor ou sabor abacaxi, que deve ser dissolvida em 1 xícara de água fervente.',
      ] },
    ],
  },
  {
    id: 'danoninho',
    titulo: 'danoninho',
    cat: 'sobremesas', tinta: 'pink', ponto: 'vermelho', desenho: 'morango',
    originais: ['danoninho'],
    blocos: [
      { lista: [
        '500 gramas de morangos limpos',
        '6 colheres de sopa de açúcar',
        { passo: 'Juntar e aferventar só para tirar a acidez e depois de frio bater no liquidificador c/:' },
        '2 xícaras de chá de leite frio',
        'essência de morango',
        '500 gramas de ricota fresca',
        '1 lata de creme de leite',
        { passo: 'Levar para gelar.' },
      ] },
    ],
  },
  {
    id: 'bananas-carameladas',
    titulo: 'bananas carameladas com sorvete',
    cat: 'sobremesas', tinta: 'caramelo', ponto: 'ocre', desenho: 'taca',
    originais: ['bananas-carameladas'],
    blocos: [
      { texto: [
        'Numa frigideira grande, aqueça 2 colheres de sopa de manteiga sem sal.',
        'Aumente o fogo e doure 4 bananas nanicas grandes cortadas em rodelas.',
        'Acrescente 4 colheres de sopa de açúcar e cozinhe até começar a dourar. Junte 1 xícara de chá de suco de laranja e 1 colher de chá de gengibre ralado. Cozinhe até reduzir o molho (que deve ficar ligeiramente encorpado).',
        'Monte as taças colocando o sorvete e a banana caramelada por cima.',
      ] },
    ],
  },
  {
    id: 'salame',
    titulo: 'salame de chocolate',
    cat: 'sobremesas', tinta: 'marrom', ponto: 'marrom', desenho: 'salame',
    originais: ['salame', 'salame-2'],
    blocos: [
      { titulo: 'ingredientes:', lista: [
        '200 gr de biscoito maizena',
        '4 gemas de ovos',
        '60 ml de rum (1 cálice)',
        '5 colheres sopa de açúcar',
        '3 colheres sopa de manteiga',
        '200 gr de chocolate em pó (garoto)',
        'manteiga e açúcar para polvilhar',
      ] },
      { titulo: 'modo de preparo:', texto: [
        'Coloque os biscoitos numa tigela e quebre em pequenos pedaços, cuidado para não esmagar demais pois a intenção não é obter uma farofa. Junte os ingredientes restantes aos biscoitos quebrados e amasse bem com as mãos até obter uma massa lisa e uniforme.',
        'Separe a massa em 3 porções iguais, corte 3 retângulos de filme plástico (30 cm comprimento) e unte com manteiga e açúcar.',
        'Coloque cada porção no centro de cada plástico, enrole a massa com o plástico e aperte para obter a forma de um salame e feche as pontas como se fosse embrulhar um bombom.',
        'Leve à geladeira por no mínimo 6 horas. Retire o plástico, corte em fatias e sirva a seguir. Pode ser servido com sorvete de creme.',
      ] },
    ],
  },
  {
    id: 'panqueca',
    titulo: 'panqueca doce',
    credito: 'da Rose',
    cat: 'sobremesas', tinta: 'caramelo', ponto: 'caramelo', desenho: 'panqueca',
    originais: ['panqueca'],
    blocos: [
      { lista: [
        '2 xícaras de farinha de trigo',
        '2 colheres de sopa de açúcar',
        '1 colher de café de sal',
        '1 1/2 xícara de leite',
        '2 ovos',
        'baunilha',
        '2 colheres de sopa de pó royal',
      ] },
      { texto: [
        'Bater tudo no liquidificador e assar na frigideira untando com manteiga.',
      ] },
    ],
  },

  // ───────────── biscoitos
  {
    id: 'biscoitos-aveia',
    titulo: 'biscoitos de aveia',
    cat: 'biscoitos', tinta: 'avela', ponto: 'marrom', desenho: 'aveia',
    originais: ['biscoitos-aveia'],
    blocos: [
      { lista: [
        '1 xíc. (chá) de açúcar (160 gr) pode ser mascavo',
        '1/2 xíc. (chá) de margarina de tablete (80 gr) temperatura ambiente ou gelada.',
        '2 ovos inteiros',
        '2 colh. (chá) de fermento em pó',
        '1 colh. (chá) de baunilha',
        '1 colh. (chá) de canela em pó',
        '2 xíc. (chá) de aveia (220 gr)',
        '1 xíc. (chá) de farinha de trigo (130 gr)',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Misturar tudo sem amassar muito.',
        'Colocar porções da massa c/ uma colher de sobremesa.',
        'Assadeira untada e enfarinhada.',
        'Forno pré-aquecido 200° (± 20 min).',
      ] },
      { titulo: 'obs:', texto: [
        'Pode colocar: passas, nozes, gergilim, coco, castanhas, semente de girassol, chia, damasco. Eu coloco um pouquinho de tudo isso.',
        'Quando tirar do forno ele parece estar cru ainda, mas ele seca.',
        'Não deixar muito no forno, fica duro.',
        'Colocar em potes tampados.',
      ] },
    ],
  },
  {
    id: 'sequilhos',
    titulo: 'sequilhos de nata',
    cat: 'biscoitos', tinta: 'azul', ponto: 'azul', desenho: 'sequilhos',
    originais: ['sequilhos'],
    blocos: [
      { lista: [
        '2 colheres de manteiga',
        '4 colheres de açúcar',
        '2 gemas',
        '1/2 xícara de nata ou creme de leite',
        '1 pitada de sal',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Bater tudo até ficar um creme fofo, peneirar 3 xícaras de farinha de trigo ou maizena com 1 colher de sobremesa de pó royal.',
        'Assar em forma sem precisar untar.',
      ] },
    ],
  },
  {
    id: 'cookies',
    titulo: 'cookies',
    sub: '(tradicional)',
    credito: 'by Gabi',
    cat: 'biscoitos', tinta: 'marrom', ponto: 'marrom', desenho: 'cookies',
    originais: ['cookies'],
    blocos: [
      { lista: [
        '1/2 xícara de açúcar',
        '3/4 xícara de açúcar mascavo',
        '1 colher de chá de sal',
        '1/2 xícara de manteiga derretida',
        '1 ovo',
        '1 colher de chá de extrato de baunilha',
        '1 1/4 xícara de farinha de trigo',
        'gotas de chocolate/goiabada a gosto',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Em uma tigela, bata o açúcar normal, o açúcar mascavo, sal e a manteiga derretida até formar uma pasta. Bata o ovo e a baunilha. Depois peneire a farinha (para que não forme pelotes).',
        'Misture as gotas de chocolate ou os pedaços de goiabada e deixe a massa descansar na geladeira até o dia seguinte para um sabor mais intenso, ou se não quiser esperar tanto, coloque no freezer por mais ou menos duas horas.',
        'Unte a forma com manteiga. Faça bolinhas com a massa e coloque na forma, mantendo uma distância entre as bolinhas de cerca de 5cm (pois as bolinhas vão "derreter" e ficar no formato dos cookies).',
        'Asse por 12 ou 15 minutos a 180°, até que as bordas estejam quase começando a dourar.',
      ] },
    ],
  },

  // ───────────── pra beliscar
  {
    id: 'amendoim',
    titulo: 'amendoim doce',
    sub: 'de microondas',
    cat: 'beliscar', tinta: 'telha', ponto: 'marrom', desenho: 'amendoim',
    originais: ['amendoim'],
    blocos: [
      { lista: [
        '500 gramas de amendoim cru',
        '1 1/2 xícara de chá de açúcar',
        '1/2 xícara de chá de água',
        '2 colheres sopa chocolate em pó',
        '1 colher chá fermento em pó',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Coloque em um refratário redondo (25 cm diâmetro) todos os ingredientes e leve ao micro-ondas por 10 a 12 minutos na potência alta até que o açúcar derreta. Mexa na metade do tempo. Retire e mexa até secar os amendoins e se soltarem.',
      ] },
    ],
  },
  {
    id: 'pipoca-microondas',
    titulo: 'pipoca doce de microondas',
    cat: 'beliscar', tinta: 'vermelho', ponto: 'vermelho', desenho: 'pipoca-tigela',
    originais: ['pipoca-microondas'],
    blocos: [
      { lista: [
        '5 colhs. milho',
        '5 colhs. água',
        '3 colhs. açúcar',
        '1 colh. chá vinagre branco',
        '1 colh. chá margarina',
      ] },
      { texto: [
        'Colocar todos os ingredientes no micro por 8 a 10 min. (alta).',
        'Tirar e mexer, misturar o açúcar do fundo.',
      ] },
    ],
  },
  {
    id: 'pipoca-doce',
    titulo: 'pipoca doce',
    cat: 'beliscar', tinta: 'pink', ponto: 'rosa', desenho: 'pipoca-saco',
    originais: ['pipoca-doce'],
    blocos: [
      { titulo: 'para 100 gramas de milho estourado:', lista: [
        '2 xícaras de chá de açúcar',
        '1 xícara de chá de água',
        '2 colheres de sopa de vinagre',
      ] },
      { texto: [
        'Colocar a água, o açúcar e o vinagre numa panela em fogo forte, sem mexer, até dar ponto de bala (cor de guaraná).',
        'Untar um recipiente e juntar a pipoca estourada com a calda quente, mexer bem rápido e despejar no recipiente untado.',
      ] },
    ],
  },

  // ───────────── salgados
  {
    id: 'torta-salgada',
    titulo: 'torta salgada',
    cat: 'salgados', tinta: 'ocre', ponto: 'avela', desenho: 'torta',
    originais: ['torta-salgada'],
    blocos: [
      { titulo: 'ingredientes:', lista: [
        '2 ovos',
        '2 xícaras de leite',
        '1/2 xícara de óleo',
        '1 colher de sopa de pó royal',
        '6 colheres de farinha de trigo',
        'sal a gosto',
      ] },
      { titulo: 'modo de fazer:', texto: [
        'Bata tudo no liquidificador, coloque metade da massa numa forma untada com óleo e farinha, coloque o recheio e o restante da massa por cima.',
      ] },
      { titulo: 'recheio:', texto: [
        'Frango, palmito, carne moída ou atum.',
      ] },
    ],
  },
];
