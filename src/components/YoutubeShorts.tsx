import { useState } from 'react';
import { Play, Eye, Youtube, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

// Top 6 Shorts mais visualizados do canal @sonho.studio (verificado em 24/12/2026).
// Player do YouTube carregado só no clique (facade com a capa oficial do vídeo).
const shorts = [
  { id: 'kngOMEU4sRw', title: 'A evolução dos consoles de 1990 até 2026', views: '148 mil' },
  { id: '0icbHGsSwxs', title: 'O ovo que cansou de ser quebrado', views: '24 mil' },
  { id: 'h34X61ynnNs', title: 'Minecraft na vida real', views: '14 mil' },
  { id: 'FRu21sSjnSo', title: 'Velho Barreiro ganhou vida', views: '9,4 mil' },
  { id: 'Fv6MkmE_ALs', title: 'Upscale de imagem com IA em segundos', views: '5,6 mil' },
  { id: 'tdxFs8fV4mU', title: 'Até o ventilador pediu férias', views: '5,3 mil' },
];

function ShortCard({ id, title, views, rank }: { id: string; title: string; views: string; rank: number }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-3xl border border-white/10 bg-[#161616] shadow-xl">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          className="absolute inset-0 h-full w-full"
          frameBorder="0"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir: ${title}, ${views} visualizações`}
          className="group absolute inset-0 text-left"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />
          <span className="absolute left-4 top-4 rounded-full bg-brand-accent px-3 py-1 text-xs font-black text-black">
            #{rank}
          </span>
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-accent text-black shadow-[0_0_25px_rgba(255,215,0,0.45)] transition-transform group-hover:scale-110">
            <Play size={28} fill="currentColor" />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-4">
            <span className="block text-sm font-bold leading-snug text-white">{title}</span>
            <span className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-white/80">
              <Eye size={14} className="text-brand-accent" />
              {views} visualizações
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export function YoutubeShorts() {
  return (
    <section id="sonho-studio-youtube" className="border-t border-white/10 bg-[#0e0e0e] py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-brand-accent">
            255 mil visualizações no canal
          </p>
          <h2 className="font-heading text-4xl font-black text-brand-light md:text-5xl">
            OS MAIS VISTOS NO YOUTUBE
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Os 6 Shorts mais visualizados do @sonho.studio. Vídeo curto com IA
            que segura atenção aqui é o mesmo que para o dedo no anúncio da sua loja.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {shorts.map((short, i) => (
            <ShortCard key={short.id} {...short} rank={i + 1} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <a
            href="https://www.youtube.com/@sonho.studio"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-black text-brand-light transition-all hover:border-brand-accent hover:text-brand-accent"
          >
            <Youtube size={18} />
            Inscrever-se no canal
          </a>
          <a
            href="/orcamento"
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3.5 font-black text-black shadow-[0_0_20px_rgba(255,215,0,0.35)] transition-all hover:scale-105"
          >
            Quero um vídeo assim — teste R$ 47
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
