import { Fragment, useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles, Play, MessageCircle, Megaphone, Image as ImageIcon,
  Clapperboard, Shapes, UserRound, Camera, ChevronDown,
} from 'lucide-react';
import { galeria, galeriaCategorias, type GaleriaItem } from '../config/galeria';

// Galeria de Resultados completa (174 itens do Se Vira AI).
// modo="filtro": abas por categoria (Home). modo="categorias": seções separadas
// por categoria, cada uma com cabeçalho, contagem e "mostrar mais" (Portfólio).
const PASSO = 24;
const PASSO_CATEGORIA = 8;

const INFO_CATEGORIA: Record<string, { icone: typeof Sparkles; descricao: string }> = {
  'Objetos Falantes': { icone: MessageCircle, descricao: 'Produto com rosto, voz e personalidade — o formato que adaptamos para a sua loja.' },
  Publicidade: { icone: Megaphone, descricao: 'Foto e criativo de anúncio gerados com IA, prontos para vender.' },
  'Imagens/Artes': { icone: ImageIcon, descricao: 'Artes, cenários e imagens profissionais para feed, catálogo e campanha.' },
  Vídeos: { icone: Clapperboard, descricao: 'Vídeos curtos com IA: movimento, narração e legenda para Reels, TikTok e Shopee.' },
  Personagens: { icone: Shapes, descricao: 'Personagens criados com IA para dar cara e voz à sua marca.' },
  Avatares: { icone: UserRound, descricao: 'Avatares e apresentadores virtuais, sem ninguém precisar aparecer.' },
  Influencer: { icone: Camera, descricao: 'Influencer virtual em cenas do dia a dia, conteúdo sem sessão de fotos.' },
};

function ItemGaleria({ item }: { item: GaleriaItem }) {
  if (item.tipo === 'video') {
    return (
      <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-black">
        <video
          src={item.src}
          controls
          preload="none"
          playsInline
          className="w-full h-full object-cover"
          aria-label={item.alt}
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wide bg-black/70 backdrop-blur-xs text-brand-accent px-2.5 py-1 rounded-md border border-white/10 pointer-events-none">
          <Play size={12} /> Vídeo
        </span>
      </div>
    );
  }
  return (
    <a
      href={item.src}
      target="_blank"
      rel="noreferrer"
      className="group relative block aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-black/40"
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <span className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="absolute bottom-3 left-3 text-[11px] font-black uppercase tracking-wide bg-black/70 backdrop-blur-xs text-brand-accent px-2.5 py-1 rounded-md border border-white/10">
        {item.categoria}
      </span>
    </a>
  );
}

function CabecalhoGaleria() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mb-10"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/30 mb-4">
        <Sparkles size={14} /> Galeria de Resultados
      </div>
      <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
        O QUE A GENTE CRIA COM IA.
      </h2>
      <p className="text-lg text-gray-400 max-w-2xl mx-auto">
        {galeria.length} criações nossas, separadas por categoria — o mesmo pipeline que
        produz o vídeo e a imagem do seu produto.
      </p>
    </motion.div>
  );
}

function RodapeGaleria() {
  return (
    <p className="text-center text-sm text-gray-500 mt-12">
      Quer o seu produto assim?{' '}
      <a href="/orcamento?pacote=video-teste" className="text-brand-accent font-bold hover:underline">
        Comece pelo vídeo teste de R$ 47
      </a>
      .
    </p>
  );
}

function GaleriaPorCategorias() {
  const [visiveis, setVisiveis] = useState<Record<string, number>>({});
  const categorias = galeriaCategorias.filter((c) => c !== 'Todos');

  return (
    <div className="space-y-16">
      {categorias.map((cat) => {
        const itens = galeria.filter((g) => g.categoria === cat);
        const mostrar = visiveis[cat] ?? PASSO_CATEGORIA;
        const info = INFO_CATEGORIA[cat];
        const Icone = info?.icone ?? Sparkles;
        return (
          <div key={cat} id={`galeria-${cat.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 mb-6"
            >
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-brand-accent text-[#0a0a0a] flex items-center justify-center shadow-[0_0_24px_rgba(255,215,0,0.35)]">
                <Icone size={24} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-heading font-black uppercase leading-none">
                  {cat}{' '}
                  <span className="text-brand-accent text-lg align-middle">({itens.length})</span>
                </h3>
                <p className="text-gray-400 mt-1.5 max-w-2xl">{info?.descricao}</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {itens.slice(0, mostrar).map((item) => (
                <Fragment key={item.src}><ItemGaleria item={item} /></Fragment>
              ))}
            </div>

            {mostrar < itens.length && (
              <div className="text-center mt-7">
                <button
                  onClick={() => setVisiveis((v) => ({ ...v, [cat]: mostrar + 16 }))}
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-brand-accent hover:text-[#0a0a0a] border border-brand-accent/50 text-brand-light px-6 py-3 rounded-full font-black text-sm transition-colors"
                >
                  MOSTRAR MAIS DE {cat.toUpperCase()} ({itens.length - mostrar} restantes)
                  <ChevronDown size={16} />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function GaleriaComFiltro() {
  const [categoria, setCategoria] = useState('Todos');
  const [visiveis, setVisiveis] = useState(PASSO);
  const itens = categoria === 'Todos' ? galeria : galeria.filter((g) => g.categoria === categoria);
  const mostrados = itens.slice(0, visiveis);

  const trocarCategoria = (cat: string) => {
    setCategoria(cat);
    setVisiveis(PASSO);
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {galeriaCategorias.map((cat) => {
          const total = cat === 'Todos' ? galeria.length : galeria.filter((g) => g.categoria === cat).length;
          return (
            <button
              key={cat}
              onClick={() => trocarCategoria(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors border ${
                categoria === cat
                  ? 'bg-brand-accent text-[#0a0a0a] border-brand-accent'
                  : 'bg-white/5 text-brand-light border-white/15 hover:border-brand-accent/60'
              }`}
            >
              {cat} <span className="opacity-60 font-semibold">({total})</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {mostrados.map((item) => (
          <Fragment key={item.src}><ItemGaleria item={item} /></Fragment>
        ))}
      </div>

      <div className="text-center mt-10">
        <p className="text-sm text-gray-500 mb-4">
          Mostrando {mostrados.length} de {itens.length}
          {categoria !== 'Todos' ? ` em ${categoria}` : ''}.
        </p>
        {visiveis < itens.length && (
          <button
            onClick={() => setVisiveis((v) => v + PASSO)}
            className="inline-flex bg-brand-accent text-[#0a0a0a] px-8 py-3.5 rounded-full font-black hover:scale-105 transition-transform"
          >
            MOSTRAR MAIS
          </button>
        )}
      </div>
    </>
  );
}

export function GaleriaResultados({ modo = 'filtro' }: { modo?: 'filtro' | 'categorias' }) {
  return (
    <section id="galeria-resultados" className="py-24 bg-[#0e0e0e] border-y border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <CabecalhoGaleria />
        {modo === 'categorias' ? <GaleriaPorCategorias /> : <GaleriaComFiltro />}
        <RodapeGaleria />
      </div>
    </section>
  );
}
