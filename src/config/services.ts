import { serviceImages } from './images';

// Foco principal da Sonho Studio: criação de vídeos e imagens com IA.
// Sites são o complemento (página para fechar a venda), não o carro-chefe.
export type ServiceCategory = 'Todos' | 'Vídeos com IA' | 'Imagens com IA' | 'Sites';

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
    description: 'Comece pequeno: 1 vídeo completo do seu produto, sem você gravar nada. Se fechar um pacote em até 7 dias, os R$ 47 são abatidos.',
    category: 'Vídeos com IA',
    price: 47,
    deliveryTime: 'Até 48h úteis',
    includes: ['Roteiro com gancho nos 2 primeiros segundos', 'Narração natural + animação', 'Legenda queimada e capa', 'Legenda do post pronta', '1 rodada de ajuste'],
    isPopular: true,
    image: serviceImages.iaVideoProduto,
  },
  {
    id: 'videos-essencial',
    name: 'Vídeos Essencial (mensal)',
    description: '8 vídeos com IA por mês para postar 2x por semana sem se preocupar com gravação. Sai por cerca de R$ 62 por vídeo.',
    category: 'Vídeos com IA',
    price: 497,
    deliveryTime: 'Lotes semanais',
    includes: ['8 vídeos/mês (9:16)', 'Roteiro, narração e animação', 'Legenda queimada + capa', 'Legenda do post + hashtags'],
    image: serviceImages.provaVideoReal1,
  },
  {
    id: 'conteudo-completo',
    name: 'Conteúdo Completo (mensal)',
    description: 'O pacote para não pensar em conteúdo: 8 vídeos + 20 imagens/artes com IA por mês, tudo a partir das fotos dos seus produtos.',
    category: 'Vídeos com IA',
    price: 697,
    deliveryTime: 'Lotes semanais',
    includes: ['8 vídeos com IA/mês (9:16)', '20 imagens/artes com IA/mês', 'Capas, legendas e hashtags', '1 versão Shopee Vídeos/mês', 'Sugestão de produtos da semana'],
    isPopular: true,
    image: serviceImages.iaConteudoCompleto,
  },
  {
    id: 'videos-loja-ativa',
    name: 'Loja Ativa (mensal)',
    description: '20 vídeos + 30 imagens com IA por mês para quem vende todo dia e precisa de conteúdo quase diário. Cerca de R$ 50 por vídeo.',
    category: 'Vídeos com IA',
    price: 997,
    deliveryTime: 'Lotes semanais',
    includes: ['20 vídeos com IA/mês (9:16)', '30 imagens/artes com IA/mês', 'Capas, legendas e hashtags', '4 versões Shopee Vídeos/mês', 'Prioridade na fila de produção'],
    image: serviceImages.iaVideosMensais,
  },
  {
    id: 'pack-imagens-produto',
    name: 'Pack Imagens de Produto com IA',
    description: 'Sua foto comum vira foto de anúncio: 10 imagens profissionais do seu produto em cenários diferentes, sem estúdio e sem fotógrafo.',
    category: 'Imagens com IA',
    price: 147,
    deliveryTime: 'Até 3 dias úteis',
    includes: ['10 imagens de produto com IA', 'Antes/depois e cenários de uso', 'Fundo limpo p/ marketplace', 'Formatos feed, story e capa', '1 rodada de ajuste'],
    isPopular: true,
    image: serviceImages.iaImagemAntesDepois,
  },
  {
    id: 'imagens-mensal',
    name: 'Imagens e Artes (mensal)',
    description: '20 imagens/artes com IA por mês para feed, stories, promoções e catálogo — sua loja com cara profissional todo dia.',
    category: 'Imagens com IA',
    price: 297,
    deliveryTime: 'Lotes semanais',
    includes: ['20 imagens/artes com IA/mês', 'Artes de promoção e datas comemorativas', 'Capas de destaque e posts', 'Formatos feed e story'],
    image: serviceImages.socialPackGrid,
  },
  {
    id: 'pagina-links-cardapio',
    name: 'Página de Links ou Cardápio Digital',
    description: 'Complemento rápido: uma página bonita no celular para o cliente ver produtos/cardápio e chamar no WhatsApp.',
    category: 'Sites',
    price: 247,
    deliveryTime: '2-3 dias úteis',
    includes: ['Design responsivo', 'Produtos ou cardápio com fotos e preços', 'Botão de WhatsApp', 'QR Code para mesa/balcão', 'Publicação incluída'],
    image: serviceImages.cardapioDigitalBurger,
  },
  {
    id: 'landing-page-express',
    name: 'Landing Page Express',
    description: 'Uma página de vendas feita para transformar a visita do seu vídeo em conversa no WhatsApp.',
    category: 'Sites',
    price: 497,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    includes: ['Design personalizado', 'Texto de vendas estruturado', 'WhatsApp e formulário', 'SEO básico e Analytics', '1 rodada de ajustes'],
    image: serviceImages.landingPageMacbook,
  },
  {
    id: 'site-presenca-local',
    name: 'Site Presença Local',
    description: 'Site enxuto e profissional para o cliente te encontrar no Google e chamar no WhatsApp.',
    category: 'Sites',
    price: 897,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    includes: ['Início, serviços e contato', 'WhatsApp integrado', 'Google Maps', 'SEO básico e Analytics', '1 rodada de ajustes'],
    image: serviceImages.landingPageMacbook,
  },
  {
    id: 'site-mais-videos',
    name: 'Site + Vídeos de Lançamento',
    description: 'Landing page nova já com 4 vídeos com IA para divulgar a oferta na estreia.',
    category: 'Sites',
    price: 997,
    deliveryTime: 'Até 5 dias úteis (1ª versão)',
    includes: ['Landing Page Express completa', '4 vídeos com IA (9:16)', 'Capas e legendas dos posts', 'WhatsApp, Maps e SEO básico', '1 rodada de ajustes'],
    image: serviceImages.iaVideoProduto,
  },
];
