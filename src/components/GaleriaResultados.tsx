import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Play } from 'lucide-react';
import { galeria, galeriaCategorias } from '../config/galeria';

// Galeria de Resultados completa (174 itens do Se Vira AI): filtros por
// categoria, lazy loading e paginação "mostrar mais" para não pesar a página.
const PASSO = 24;

export function GaleriaResultados() {
  const [categoria, setCategoria] = useState('Todos');
  const [visiveis, setVisiveis] = useState(PASSO);
  const itens = categoria === 'Todos' ? galeria : galeria.filter((g) => g.categoria === categoria);
  const mostrados = itens.slice(0, visiveis);

  const trocarCategoria = (cat: string) => {
    setCategoria(cat);
    setVisiveis(PASSO);
  };

  return (
    <section id="galeria-resultados" className="py-24 bg-[#0e0e0e] border-y border-white/10">
      <div className="container mx-auto px-4 md:px-6">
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
            {galeria.length} criações nossas: objetos falantes, publicidade, imagens, vídeos,
            personagens, avatares e influencer virtual — o mesmo pipeline que produz o conteúdo
            do seu produto.
          </p>
        </motion.div>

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
          {mostrados.map((item) =>
            item.tipo === 'video' ? (
              <div
                key={item.src}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-black"
              >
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
            ) : (
              <a
                key={item.src}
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
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-3 text-[11px] font-black uppercase tracking-wide bg-black/70 backdrop-blur-xs text-brand-accent px-2.5 py-1 rounded-md border border-white/10">
                  {item.categoria}
                </span>
              </a>
            ),
          )}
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
          <p className="text-sm text-gray-500 mt-8">
            Quer o seu produto assim?{' '}
            <a href="/orcamento?pacote=video-teste" className="text-brand-accent font-bold hover:underline">
              Comece pelo vídeo teste de R$ 47
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
