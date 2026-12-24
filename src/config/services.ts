import { serviceImages } from './images';

// Foco da Sonho Studio: montagem de sites + criação de vídeos com IA.
// Qualquer outro serviço só é vendido sob demanda, fora da vitrine.
export type ServiceCategory = 'Todos' | 'Sites' | 'Vídeos com IA';

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  price: number;
  deliveryTime: string;
  includes: string[];
  isPopular?: boolean;
  image: string;
}

export const services: Service[] = [
  {
    id: 'video-teste',
    name: 'Vídeo Teste com IA',
    description: 'Comece pequeno: 1 vídeo completo do seu produto, sem você gravar nada. Se fechar um pacote em até 7 dias, os R$ 97 são abatidos.',
    category: 'Vídeos com IA',
    price: 97,
    deliveryTime: 'Até 48h úteis',
    includes: ['Roteiro com gancho nos 2 primeiros segundos', 'Narração natural + animação', 'Legenda queimada e capa', 'Legenda do post pronta', '1 rodada de ajuste'],
    isPopular: true,
    image: serviceImages.reelsShortsApp,
  },
  {
    id: 'videos-essencial',
    name: 'Vídeos Essencial (mensal)',
    description: '8 vídeos com IA por mês para postar 2x por semana sem se preocupar com gravação.',
    category: 'Vídeos com IA',
    price: 1097,
    deliveryTime: 'Lotes semanais',
    includes: ['8 vídeos/mês (9:16)', 'Roteiro, narração e animação', 'Legenda queimada + capa', 'Legenda do post + hashtags'],
    image: serviceImages.producaoVideoReels,
  },
  {
    id: 'videos-crescimento',
    name: 'Vídeos Crescimento (mensal)',
    description: '12 vídeos com IA por mês: 3 posts por semana com constância, a partir das fotos dos seus produtos.',
    category: 'Vídeos com IA',
    price: 1497,
    deliveryTime: 'Lotes semanais',
    includes: ['12 vídeos/mês (9:16)', 'Roteiro, narração e animação', 'Legenda queimada + capa', '1 versão Shopee Vídeos/mês', 'Sugestão de produtos da semana'],
    isPopular: true,
    image: serviceImages.fotosIaTratamento,
  },
  {
    id: 'videos-loja-ativa',
    name: 'Vídeos Loja Ativa (mensal)',
    description: '20 vídeos com IA por mês para quem vende todo dia e precisa de conteúdo quase diário.',
    category: 'Vídeos com IA',
    price: 2197,
    deliveryTime: 'Lotes semanais',
    includes: ['20 vídeos/mês (9:16)', 'Roteiro, narração e animação', 'Legenda queimada + capa', '4 versões Shopee Vídeos/mês', 'Prioridade na fila de produção'],
    image: serviceImages.socialPackGrid,
  },
  {
    id: 'pagina-links-cardapio',
    name: 'Página de Links ou Cardápio Digital',
    description: 'Uma página rápida e bonita no celular para o cliente ver produtos/cardápio e chamar no WhatsApp.',
    category: 'Sites',
    price: 497,
    deliveryTime: '2-3 dias úteis',
    includes: ['Design responsivo', 'Produtos ou cardápio com fotos e preços', 'Botão de WhatsApp', 'QR Code para mesa/balcão', 'Publicação incluída'],
    image: serviceImages.cardapioDigitalBurger,
  },
  {
    id: 'landing-page-express',
    name: 'Landing Page Express',
    description: 'Uma página de vendas feita para transformar visita em conversa no WhatsApp.',
    category: 'Sites',
    price: 997,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    includes: ['Design personalizado', 'Texto de vendas estruturado', 'WhatsApp e formulário', 'SEO básico e Analytics', '1 rodada de ajustes'],
    image: serviceImages.landingPageMacbook,
  },
  {
    id: 'site-presenca-local',
    name: 'Site Presença Local',
    description: 'Site enxuto e profissional para o cliente te encontrar no Google e chamar no WhatsApp.',
    category: 'Sites',
    price: 1997,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    includes: ['Início, serviços e contato', 'WhatsApp integrado', 'Google Maps', 'SEO básico e Analytics', '1 rodada de ajustes'],
    isPopular: true,
    image: serviceImages.equipeSonhoStudio,
  },
  {
    id: 'site-mais-videos',
    name: 'Site + Vídeos de Lançamento',
    description: 'Landing page nova já com 4 vídeos com IA para divulgar a oferta na estreia.',
    category: 'Sites',
    price: 2497,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    includes: ['Landing Page Express completa', '4 vídeos com IA (9:16)', 'Capas e legendas dos posts', 'WhatsApp, Maps e SEO básico', '1 rodada de ajustes'],
    image: serviceImages.catalogoDigitalVinhos,
  },
];
