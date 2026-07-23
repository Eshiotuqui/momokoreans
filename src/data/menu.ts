export interface MenuItem {
  name: string
  nameKr?: string
  price: number
  description: string
  tag?: string
  spicy?: boolean
}

export interface MenuCategory {
  title: string
  titleKr: string
  emoji: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    title: "Entradas & Acompanhamentos",
    titleKr: "전채 & 반찬",
    emoji: "🥟",
    items: [
      { name: "Kimbap Carne", nameKr: "김밥", price: 45, description: "10 pedaços — Arroz coreano, vegetais, bulgogui envoltos em alga." },
      { name: "Kimbap Vegetariano", nameKr: "김밥", price: 39, description: "10 pedaços — Arroz coreano, vegetais e ovo envoltos em alga." },
      { name: "Kimchi", nameKr: "김치", price: 10, description: "Conserva tradicional coreana feita com acelga fermentada.", spicy: true },
      { name: "Corn Dog Simples", nameKr: "핫도그", price: 20, description: "Só salsicha no estilo coreano." },
      { name: "Corn Dog Queijo", nameKr: "핫도그", price: 25, description: "Metade queijo, metade salsicha." },
      { name: "Corn Dog Queijo e Batata", nameKr: "핫도그", price: 28, description: "Salsicha, queijo e quadrados de batata na massa." },
      { name: "Karaage", price: 35, description: "Porção 200g de Frango Frito." },
      { name: "Mini Rolinho de Queijo", price: 30, description: "10 unidades." },
      { name: "Rolinho Primavera Legumes", price: 29, description: "5 unidades." },
      { name: "Guioza", price: 35, description: "6 unidades — Suíno ou vegetariano." },
      { name: "Shimeji na Manteiga", price: 39, description: "Shimeji salteado na manteiga." },
    ],
  },
  {
    title: "Pratos Quentes",
    titleKr: "따뜻한 요리",
    emoji: "🔥",
    items: [
      { name: "Bibimbap", nameKr: "비빔밥", price: 65, description: "Tigela de arroz com vegetais, proteína e ovo. Acompanha missoshiro e kimchi.", tag: "Popular" },
      { name: "Dolsot Bibimbap", nameKr: "돌솥 비빔밥", price: 70, description: "Versão quente na panela de pedra com crostinha crocante no fundo.", tag: "Chef's Choice" },
      { name: "Bulgogui", nameKr: "불고기", price: 79, description: "Fatias finas de contrafilé marinadas em molho de soja e grelhadas. Com arroz e kimchi.", tag: "Favorito" },
      { name: "Jjajangmyeon", nameKr: "짜장면", price: 70, description: "Macarrão coreano com molho espesso de feijão preto e vegetais." },
      { name: "Japchae", nameKr: "잡채", price: 55, description: "Macarrão de batata-doce com vegetais e carne em tirinhas. Acompanha kimchi." },
      { name: "Kimchi Bokumbap", nameKr: "김치볶음밥", price: 49, description: "Arroz frito com kimchi ácido, ovo frito e gergelim. Acompanha missoshiro." },
      { name: "Yakisoba", price: 69, description: "Carne ou Frango." },
      { name: "Happy Family", price: 198, description: "Frango, carne, camarão e lula salteados em chapa quente. Para 2 pessoas.", tag: "Para Compartilhar" },
      { name: "Teppanyaki", price: 99, description: "Salmão ou filet mignon. Acompanha vegetais, gohan e missoshiro." },
    ],
  },
  {
    title: "Ramyun & Caldos",
    titleKr: "라면 & 국물",
    emoji: "🍜",
    items: [
      { name: "Ramyun", nameKr: "라면", price: 39, description: "Macarrão de lámen com ovo opcional. Acompanha guioza.", spicy: true },
      { name: "Kal Guk Soo", nameKr: "칼국수", price: 45, description: "Macarrão com calda à base de anchova. Acompanha guioza.", spicy: true },
      { name: "Kimchi Jjigae", nameKr: "김치찌개", price: 69, description: "Ensopado coreano com kimchi fermentado, tofu e caldo de panceta.", spicy: true },
    ],
  },
  {
    title: "Tteokbokki",
    titleKr: "떡볶이",
    emoji: "🌶️",
    items: [
      { name: "Tteokbokki Tradicional", nameKr: "떡볶이", price: 49, description: "Bolinhos de massa de arroz em molho picante e agridoce.", spicy: true, tag: "Clássico" },
      { name: "Tteokbokki com Queijo", price: 55, description: "Versão com queijo derretido.", spicy: true },
      { name: "Tteokbokki Rosé", price: 49, description: "Bolinhos de arroz no molho rosé apimentado.", spicy: true },
      { name: "Tteokbokki Rosé com Queijo", price: 55, description: "Rosé com queijo derretido.", spicy: true },
      { name: "Tteokbokki Carbonara", price: 59, description: "Estilo carbonara com brócolis e bacon." },
    ],
  },
  {
    title: "Frango Frito Coreano",
    titleKr: "치킨",
    emoji: "🍗",
    items: [
      { name: "Meio a Meio 300g", price: 49, description: "Metade ao molho coreano agridoce e picante, metade tradicional crocante.", tag: "Mais Pedido" },
      { name: "Inteiro ao Molho 300g", price: 54, description: "Todo envolvido no molho coreano agridoce e picante.", spicy: true },
      { name: "Meio a Meio 600g", price: 89, description: "Para compartilhar — metade ao molho, metade crocante.", tag: "Para Compartilhar" },
    ],
  },
  {
    title: "Churrasco Coreano",
    titleKr: "고기구이",
    emoji: "🥩",
    items: [
      { name: "Peito de Boi", price: 189, description: "Corte fino, cebola, alho e alface para trouxinha. Serve 2 pessoas.", tag: "Premium" },
      { name: "Churrasco Misto", price: 189, description: "Pancetta + peito de boi com alface para trouxinha. Serve 2 pessoas.", tag: "Premium" },
    ],
  },
  {
    title: "Sobremesas",
    titleKr: "디저트",
    emoji: "🍨",
    items: [
      { name: "Sorvete Choco Pie", price: 22, description: "Alfajor coreano com marshmallow e sorvete de creme." },
      { name: "Melona", price: 15, description: "Picolé coreano de melão." },
      { name: "Samanco", price: 21, description: "Sorvete coreano em formato de peixe." },
      { name: "Samanco Pipoca", price: 27, description: "Versão especial sabor pipoca." },
    ],
  },
  {
    title: "Bebidas Coreanas",
    titleKr: "음료",
    emoji: "🧋",
    items: [
      { name: "Soju Garrafa 360ml", price: 40, description: "Destilado de arroz. Original, pêssego, fresh, morango, green grape e limão." },
      { name: "Makgeolli 750ml", price: 40, description: "Vinho de arroz. Original, banana, pêssego e morango." },
      { name: "Suco de Uva Bonbon 340ml", price: 22, description: "Suco coreano com pedaços de uva." },
      { name: "Refrigerante Coreano", price: 15, description: "Uva verde, melão, maçã verde, lichia ou McCol." },
      { name: "Café BTS", price: 25, description: "Café especial temático BTS." },
      { name: "Caipirinha de Soju", price: 30, description: "Morango, abacaxi, limão ou maracujá." },
    ],
  },
]

export const drinks = [
  { name: "Seoul", price: 24, description: "Curaçau blue com tequila e xarope de morango." },
  { name: "Chá Omomo", price: 15, description: "Vodka, suco de limão e chá mate gelado." },
  { name: "Soju Yakult", price: 35, description: "Yakult, leite condensado, soju e sprite." },
  { name: "Soda Coreana", price: 25, description: "Sprite, limão espremido e xarope de fruta." },
  { name: "Soda Coreana c/ Soju", price: 30, description: "Versão alcoólica da soda coreana." },
]
