import { useState } from 'react';
import { Play, Eye, Instagram, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

// Top 6 reels mais visualizados do @sonhobjeto (verificado em 24/12/2026).
// Embed oficial do Instagram carregado só no clique (facade), para a página
// continuar rápida e sem cookies do Instagram antes da interação.
const reels = [
  { code: 'DT_mgeIDmGs', views: '59,8 mil' },
  { code: 'DTwBVn1kgd9', views: '55,8 mil' },
  { code: 'DTyXBsfEv6E', views: '31,9 mil' },
  { code: 'DUt3wXTEiHx', views: '11,8 mil' },
  { code: 'DUvJ83_jhmb', views: '4,9 mil' },
  { code: 'DT9gZJOji68', views: '3,6 mil' },
];

function ReelCard({ code, views, rank }: { code: string; views: string; rank: number }) {
  const [playing, setPlaying] = useState(false);
  const url = `https://www.instagram.com/reel/${code}/`;

  return (
    <div className="relative aspect-[9/16] rounded-3xl overflow-hidden bg-[#161616] border border-white/10 shadow-xl">
      {playing ? (
        <iframe
          src={`${url}embed/`}
          title={`Reel do @sonhobjeto com ${views} visualizações`}
          className="absolute inset-0 h-full w-full"
          frameBorder="0"
          scrolling="no"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir ao reel número ${rank} do @sonhobjeto, ${views} visualizações`}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-[#1d1d1d] via-[#141414] to-black p-5 text-center transition-colors hover:from-[#242424]"
        >
          <span className="absolute left-4 top-4 rounded-full bg-brand-accent px-3 py-1 text-xs font-black text-black">
            #{rank}
          </span>
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-accent text-black shadow-[0_0_25px_rgba(255,215,0,0.45)] transition-transform group-hover:scale-110">
            <Play size={28} fill="currentColor" />
          </span>
          <span className="flex items-center gap-2 text-sm font-bold text-white/90">
            <Eye size={16} className="text-brand-accent" />
            {views} visualizações
          </span>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-white/50">
            <Instagram size={14} />
            @sonhobjeto
          </span>
        </button>
      )}
    </div>
  );
}

export function InstagramReels() {
  return (
    <section id="sonho-objeto-reels" className="bg-brand-dark py-24 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-brand-accent">
            Prova real no Instagram
          </p>
          <h2 className="font-heading text-4xl font-black text-brand-light md:text-5xl">
            SONHO OBJETO EM AÇÃO
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Os 6 vídeos mais visualizados do nosso canal de objetos falantes.
            É esse padrão de vídeo curto que criamos para o produto da sua loja —
            sem você gravar nada.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {reels.map((reel, i) => (
            <ReelCard key={reel.code} code={reel.code} views={reel.views} rank={i + 1} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <a
            href="https://www.instagram.com/sonhobjeto/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-black text-brand-light transition-all hover:border-brand-accent hover:text-brand-accent"
          >
            <Instagram size={18} />
            Seguir @sonhobjeto
          </a>
          <a
            href="/orcamento"
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3.5 font-black text-black shadow-[0_0_20px_rgba(255,215,0,0.35)] transition-all hover:scale-105"
          >
            Quero meu produto falando — teste R$ 47
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
