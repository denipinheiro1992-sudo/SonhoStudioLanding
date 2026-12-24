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

// Pacotes da vitrine: só sites + vídeos com IA.
// Os três primeiros aparecem em destaque na Home.
export const packages: Package[] = [
  {
    id: 'video-teste',
    name: 'Vídeo Teste com IA',
    description: 'Comece pequeno: 1 vídeo completo do seu produto, sem gravar nada. Fechando um pacote em até 7 dias, os R$ 97 são abatidos.',
    price: 97,
    deliveryTime: 'Até 48h úteis',
    badge: 'COMECE POR AQUI',
    image: serviceImages.reelsShortsApp,
    includes: [
      '1 vídeo 9:16 pronto para postar',
      'Roteiro com gancho + narração natural',
      'Animação, legenda queimada e capa',
      'Legenda do post pronta',
      '1 rodada de ajuste',
    ]
  },
  {
    id: 'videos-crescimento',
    name: 'Vídeos Crescimento',
    description: '12 vídeos com IA por mês para postar 3x por semana com constância, a partir das fotos dos seus produtos.',
    price: 1497,
    deliveryTime: 'Por mês • lotes semanais',
    badge: 'RECOMENDADO',
    image: serviceImages.producaoVideoReels,
    includes: [
      '12 vídeos/mês (Reels, TikTok, Shorts)',
      'Roteiro, narração e animação',
      'Legenda queimada + capa',
      '1 versão Shopee Vídeos/mês',
      'Sugestão de produtos da semana',
    ]
  },
  {
    id: 'site-presenca-local',
    name: 'Site Presença Local',
    description: 'Site enxuto e profissional para o cliente te encontrar no Google e chamar no WhatsApp.',
    price: 1997,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    badge: 'SITE COMPLETO',
    image: serviceImages.landingPageMacbook,
    includes: [
      'Início, serviços e contato',
      'WhatsApp integrado',
      'Google Maps',
      'SEO básico e Analytics',
      '1 rodada de ajustes',
    ]
  },
  {
    id: 'landing-page-express',
    name: 'Landing Page Express',
    description: 'Uma página de vendas feita para transformar visita em conversa no WhatsApp.',
    price: 997,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    badge: 'PÁGINA DE VENDAS',
    image: serviceImages.catalogoDigitalVinhos,
    includes: [
      'Design personalizado',
      'Texto de vendas estruturado',
      'WhatsApp e formulário',
      'SEO básico e Analytics',
      '1 rodada de ajustes',
    ]
  },
  {
    id: 'site-mais-videos',
    name: 'Site + Vídeos de Lançamento',
    description: 'Landing page nova já com 4 vídeos com IA para divulgar a oferta na estreia.',
    price: 2497,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    badge: 'COMBO',
    image: serviceImages.equipeSonhoStudio,
    includes: [
      'Landing Page Express completa',
      '4 vídeos com IA (9:16)',
      'Capas e legendas dos posts',
      'WhatsApp, Maps e SEO básico',
      '1 rodada de ajustes',
    ]
  },
  {
    id: 'pagina-links-cardapio',
    name: 'Página de Links ou Cardápio Digital',
    description: 'Página rápida e bonita no celular para ver produtos/cardápio e chamar no WhatsApp.',
    price: 497,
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

// Recorrência mensal de vídeos com IA (produção remota, sem filmagem).
export const recurringPlans = [
  {
    id: 'videos-essencial',
    name: 'Vídeos Essencial',
    description: 'Para começar a postar com constância: 2 vídeos por semana.',
    price: 1097,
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
    id: 'videos-crescimento',
    name: 'Vídeos Crescimento',
    description: 'O ritmo ideal para loja que vende toda semana: 3 vídeos por semana.',
    price: 1497,
    period: '/mês',
    deliveryTime: '12 vídeos/mês • lotes semanais',
    includes: [
      '12 vídeos com IA/mês',
      'Roteiro, narração e animação',
      'Legenda queimada + capa',
      '1 versão Shopee Vídeos/mês',
      'Sugestão de produtos da semana',
    ],
    note: 'Sem fidelidade. O vídeo teste de R$ 97 é abatido da primeira mensalidade.'
  },
  {
    id: 'videos-loja-ativa',
    name: 'Vídeos Loja Ativa',
    description: 'Conteúdo quase diário para quem vende todo dia.',
    price: 2197,
    period: '/mês',
    deliveryTime: '20 vídeos/mês • lotes semanais',
    includes: [
      '20 vídeos com IA/mês',
      'Roteiro, narração e animação',
      'Legenda queimada + capa',
      '4 versões Shopee Vídeos/mês',
      'Prioridade na fila de produção',
    ],
    note: 'Sem fidelidade. Filmagem presencial, se necessária, é orçada à parte.'
  }
];
