import { serviceImages } from './images';

export interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  deliveryTime: string;
  badge?: string;
  includes: string[];
  image: string;
}

// Vitrine: vídeos e imagens com IA primeiro; sites como complemento.
// Os três primeiros aparecem em destaque na Home.
export const packages: Package[] = [
  {
    id: 'video-teste',
    name: 'Vídeo Teste com IA',
    description: 'Comece pequeno: 1 vídeo completo do seu produto, sem gravar nada. Fechando um pacote em até 7 dias, os R$ 47 são abatidos.',
    price: 47,
    deliveryTime: 'Até 48h úteis',
    badge: 'COMECE POR AQUI',
    image: serviceImages.iaVideoProduto,
    includes: [
      '1 vídeo 9:16 pronto para postar',
      'Roteiro com gancho + narração natural',
      'Animação, legenda queimada e capa',
      'Legenda do post pronta',
      '1 rodada de ajuste',
    ]
  },
  {
    id: 'conteudo-completo',
    name: 'Conteúdo Completo',
    description: '8 vídeos + 20 imagens/artes com IA por mês. Você manda as fotos dos produtos, a gente entrega o mês inteiro de conteúdo.',
    price: 697,
    deliveryTime: 'Por mês • lotes semanais',
    badge: 'RECOMENDADO',
    image: serviceImages.iaConteudoCompleto,
    includes: [
      '8 vídeos com IA/mês (Reels, TikTok, Shorts)',
      '20 imagens/artes com IA/mês',
      'Capas, legendas e hashtags',
      '1 versão Shopee Vídeos/mês',
      'Sugestão de produtos da semana',
    ]
  },
  {
    id: 'pack-imagens-produto',
    name: 'Pack Imagens de Produto',
    description: '10 imagens profissionais do seu produto com IA a partir da sua foto comum: cenário, antes/depois e fundo limpo para marketplace.',
    price: 147,
    deliveryTime: 'Até 3 dias úteis',
    badge: 'FOTO QUE VENDE',
    image: serviceImages.iaImagemAntesDepois,
    includes: [
      '10 imagens de produto com IA',
      'Cenários de uso e antes/depois',
      'Fundo limpo p/ Shopee/Mercado Livre',
      'Formatos feed, story e capa',
      '1 rodada de ajuste',
    ]
  },
  {
    id: 'videos-essencial',
    name: 'Vídeos Essencial',
    description: '8 vídeos com IA por mês para postar 2x por semana com constância, sem gravar nada.',
    price: 497,
    deliveryTime: 'Por mês • lotes semanais',
    badge: 'PARA COMEÇAR',
    image: serviceImages.provaVideoReal1,
    includes: [
      '8 vídeos com IA/mês (9:16)',
      'Roteiro, narração e animação',
      'Legenda queimada + capa',
      'Legenda do post + hashtags',
    ]
  },
  {
    id: 'videos-loja-ativa',
    name: 'Loja Ativa',
    description: '20 vídeos + 30 imagens com IA por mês: conteúdo quase diário para quem vende todo dia.',
    price: 997,
    deliveryTime: 'Por mês • lotes semanais',
    badge: 'MAIS CONTEÚDO',
    image: serviceImages.iaVideosMensais,
    includes: [
      '20 vídeos com IA/mês (9:16)',
      '30 imagens/artes com IA/mês',
      'Capas, legendas e hashtags',
      '4 versões Shopee Vídeos/mês',
      'Prioridade na fila de produção',
    ]
  },
  {
    id: 'landing-page-express',
    name: 'Landing Page Express',
    description: 'Complemento: página de vendas para transformar a visita do seu vídeo em conversa no WhatsApp.',
    price: 497,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    badge: 'COMPLEMENTO',
    image: serviceImages.landingPageMacbook,
    includes: [
      'Design personalizado',
      'Texto de vendas estruturado',
      'WhatsApp e formulário',
      'SEO básico e Analytics',
      '1 rodada de ajustes',
    ]
  },
  {
    id: 'pagina-links-cardapio',
    name: 'Página de Links ou Cardápio Digital',
    description: 'Página rápida e bonita no celular para ver produtos/cardápio e chamar no WhatsApp, com QR Code.',
    price: 247,
    deliveryTime: '2-3 dias úteis',
    badge: 'ENTRADA RÁPIDA',
    image: serviceImages.cardapioDigitalBurger,
    includes: [
      'Design responsivo',
      'Produtos ou cardápio com fotos e preços',
      'Botão de WhatsApp',
      'QR Code para mesa/balcão',
      'Publicação incluída',
    ]
  }
];

// Recorrência mensal: vídeos + imagens com IA (produção remota, sem filmagem).
export const recurringPlans = [
  {
    id: 'videos-essencial',
    name: 'Vídeos Essencial',
    description: 'Para começar a postar com constância: 2 vídeos por semana.',
    price: 497,
    period: '/mês',
    deliveryTime: '8 vídeos/mês • lotes semanais',
    includes: [
      '8 vídeos com IA/mês',
      'Roteiro, narração e animação',
      'Legenda queimada + capa',
      'Legenda do post + hashtags',
    ],
    note: 'Sem fidelidade. Produção remota a partir de foto/link do produto.'
  },
  {
    id: 'conteudo-completo',
    name: 'Conteúdo Completo',
    description: 'Vídeo e imagem resolvidos: o mês inteiro de conteúdo da sua loja.',
    price: 697,
    period: '/mês',
    deliveryTime: '8 vídeos + 20 imagens/mês • lotes semanais',
    includes: [
      '8 vídeos com IA/mês',
      '20 imagens/artes com IA/mês',
      'Capas, legendas e hashtags',
      '1 versão Shopee Vídeos/mês',
      'Sugestão de produtos da semana',
    ],
    note: 'Sem fidelidade. O vídeo teste de R$ 47 é abatido da primeira mensalidade.'
  },
  {
    id: 'videos-loja-ativa',
    name: 'Loja Ativa',
    description: 'Conteúdo quase diário para quem vende todo dia.',
    price: 997,
    period: '/mês',
    deliveryTime: '20 vídeos + 30 imagens/mês • lotes semanais',
    includes: [
      '20 vídeos com IA/mês',
      '30 imagens/artes com IA/mês',
      'Capas, legendas e hashtags',
      '4 versões Shopee Vídeos/mês',
      'Prioridade na fila de produção',
    ],
    note: 'Sem fidelidade. Filmagem presencial, se necessária, é orçada à parte.'
  }
];
