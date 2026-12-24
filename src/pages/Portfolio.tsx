import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { serviceImages } from '../config/images';
import { GaleriaResultados } from '../components/GaleriaResultados';

const categories = ['Todos', 'Vídeos com IA', 'Imagens com IA', 'Sites'];

interface Project {
  id: number;
  title: string;
  category: string;
  tags: string[];
  image: string;
  description: string;
  href: string;
}

// Portfólio honesto: projetos próprios no ar, abertos para conferir.
// Quando houver cliente atendido (com autorização), ele entra aqui.
const projects: Project[] = [
  {
    id: 1,
    title: 'Curioso Mapeado — vídeos com mapa animado',
    category: 'Vídeos com IA',
    tags: ['Vídeos com IA'],
    image: serviceImages.iaVideosMensais,
    description: 'Canal próprio de geografia e história: roteiro, mapa animado, motion graphics, narração e legenda em vídeo curto para YouTube, Instagram e TikTok.',
    href: 'https://www.instagram.com/curiosomapeado/'
  },
  {
    id: 2,
    title: 'Casa Mapeada — vídeos de produto',
    category: 'Vídeos com IA',
    tags: ['Vídeos com IA'],
    image: serviceImages.provaVideoReal1,
    description: 'Canal próprio de organização da casa: antes/depois, demonstração de produto e gancho forte nos primeiros segundos, sem filmagem.',
    href: 'https://www.instagram.com/casamapeada/'
  },
  {
    id: 3,
    title: 'Sonho Objeto — objetos falantes com IA',
    category: 'Vídeos com IA',
    tags: ['Vídeos com IA'],
    image: serviceImages.iaVideoProduto,
    description: 'Laboratório público de vídeo com IA: objetos ganham personagem, voz e legenda. É esse formato que adaptamos para o produto da sua loja.',
    href: 'https://www.instagram.com/sonhobjeto/'
  },
  {
    id: 4,
    title: 'Página de vendas — O Brasil Explicado no Mapa',
    category: 'Sites',
    tags: ['Sites'],
    image: serviceImages.socialPackGrid,
    description: 'Landing page de infoproduto publicada e em uso: oferta clara, preço visível e botão direto para o checkout, bonita no celular.',
    href: 'https://brasil-explicado-no-mapa.vercel.app/'
  },
  {
    id: 5,
    title: 'Páginas de links dos nossos canais',
    category: 'Sites',
    tags: ['Sites'],
    image: serviceImages.cardapioDigitalBurger,
    description: 'Páginas de links rápidas para bio de Instagram/TikTok, organizando produtos e redes em um endereço só.',
    href: 'https://curioso-mapeado-links.vercel.app/'
  },
  {
    id: 6,
    title: 'Este site — Sonho Studio',
    category: 'Sites',
    tags: ['Sites'],
    image: serviceImages.landingPageMacbook,
    description: 'O site que você está vendo: preço aberto, oferta de entrada clara e caminho curto até o WhatsApp. É esse padrão que montamos para o seu negócio.',
    href: 'https://sonho-studio-landing.vercel.app/'
  },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProjects = activeCategory === 'Todos'
    ? projects
    : projects.filter(p => p.tags.includes(activeCategory));

  return (
    <div className="bg-brand-dark min-h-screen pb-24">
      {/* HEADER */}
      <section className="bg-[#111111] text-brand-light pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black mb-6">
              NOSSO <span className="text-brand-accent">PORTFÓLIO.</span>
            </h1>
            <p className="text-lg text-gray-400">
              Sem case inventado: projetos nossos no ar e a galeria completa separada por categoria — objetos falantes, publicidade, imagens, vídeos, personagens, avatares e influencer. Confira o padrão antes de contratar.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER TABS */}
      <section className="sticky top-[80px] z-30 bg-brand-dark/90 backdrop-blur-md border-b border-white/30 py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-colors ${
                  activeCategory === category
                    ? 'bg-[#111111] text-brand-light'
                    : 'bg-white/5 text-brand-light hover:bg-white/5'
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-16 container mx-auto px-4 md:px-6">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={project.id}
                className="group cursor-pointer"
              >
                <div className="w-full aspect-[16/10] bg-black/40 rounded-xl mb-4 overflow-hidden relative border border-white/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                  <div className="absolute top-4 left-4 bg-[#111111] text-brand-accent text-xs font-black px-3 py-1 rounded-full border border-brand-accent/40">PROJETO PRÓPRIO • NO AR</div>
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="text-xs font-semibold bg-[#111111]/80 backdrop-blur-xs text-brand-light px-2.5 py-1 rounded-md border border-white/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <a href={project.href} target="_blank" rel="noreferrer" className="block">
                    <h3 className="text-2xl font-heading font-black mb-1 group-hover:text-brand-accent transition-colors">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{project.description}</p>
                    <span className="text-sm font-black text-brand-accent">Abrir projeto →</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            Nenhum projeto encontrado para esta categoria no momento.
          </div>
        )}
      </section>

      <GaleriaResultados modo="categorias" />
    </div>
  );
}
