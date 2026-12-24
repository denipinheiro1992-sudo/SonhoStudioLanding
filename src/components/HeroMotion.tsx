import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clapperboard, Clock, Globe, ShieldCheck, Sparkles, Play, Captions, Zap, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { serviceImages } from '../config/images';
import { galeria } from '../config/galeria';

// Telas dos celulares = imagens reais do portfólio (galeria), coerentes com a legenda.
const fotoPortfolio = (trecho: string) =>
  galeria.find((g) => g.src.includes(trecho))?.src ?? serviceImages.iaVideoProduto;
const FOTO_CENTRO = fotoPortfolio('objeto%20%285%29'); // ovo falante na prateleira do mercado
const FOTO_ESQUERDA = fotoPortfolio('IMG_6613'); // óculos falantes na praia (publicidade)
const FOTO_DIREITA = fotoPortfolio('IMG_6667'); // cabo USB falante

// Hero animada estilo motion graphics: ilustra o trabalho de vídeo com IA
// (objeto falante no celular, legenda queimada, waveform, chips de produção).
const PALAVRAS = ['FALANDO.', 'VENDENDO.', 'APARECENDO.'];
const LEGENDAS = [
  '“Para tudo! Eu sou o seu produto…”',
  '“Me posta todo dia que eu vendo!”',
  '“Vídeo teste: R$ 47. Link na bio!”',
];

function useCiclo(total: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % total), ms);
    return () => clearInterval(id);
  }, [total, ms]);
  return i;
}

function Chip({ className, delay, children }: { className: string; delay: number; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1, y: [0, -9, 0] }}
      transition={{
        opacity: { delay, duration: 0.4 },
        scale: { delay, duration: 0.4, type: 'spring', bounce: 0.55 },
        y: { delay: delay + 0.4, duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`absolute z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wide shadow-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Telefone({
  src, alt, className, delay, legenda,
}: { src: string; alt: string; className: string; delay: number; legenda?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: [0, -12, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        y: { delay: delay + 0.6, duration: 5, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`absolute rounded-[1.9rem] border-[5px] border-[#262626] bg-black overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.75)] ${className}`}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full" />
      {legenda && (
        <div className="absolute inset-x-3 bottom-9 bg-brand-accent text-[#0a0a0a] text-[13px] leading-tight font-black text-center px-2.5 py-2 rounded-xl shadow-lg">
          {legenda}
        </div>
      )}
    </motion.div>
  );
}

export function HeroMotion() {
  const palavra = useCiclo(PALAVRAS.length, 2200);
  const legenda = useCiclo(LEGENDAS.length, 2200);

  return (
    <section id="hero-section" className="relative overflow-hidden bg-[#070707] pt-16 pb-16 lg:pt-24 lg:pb-24">
      <style>{`
        @keyframes hero-grid { from { background-position: 0 0; } to { background-position: 56px 56px; } }
        @keyframes hero-shine { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes hero-progress { from { width: 4%; } to { width: 100%; } }
        .hero-grid-bg {
          background-image: linear-gradient(rgba(255,215,0,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.055) 1px, transparent 1px);
          background-size: 56px 56px;
          animation: hero-grid 7s linear infinite;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 78%);
          -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 78%);
        }
        .hero-shine-text {
          background: linear-gradient(100deg, #ffd700 20%, #fff3b0 40%, #ffd700 60%);
          background-size: 200% auto;
          -webkit-background-clip: text; background-clip: text; color: transparent;
          animation: hero-shine 3.2s linear infinite;
        }
        .hero-progress-bar { animation: hero-progress 6.6s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-grid-bg, .hero-shine-text, .hero-progress-bar { animation: none; }
        }
      `}</style>

      {/* Fundo: grade em movimento + brilhos */}
      <div aria-hidden className="hero-grid-bg absolute inset-0 pointer-events-none" />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 right-[8%] w-[480px] h-[480px] rounded-full bg-brand-accent/20 blur-[130px] pointer-events-none"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-[-6%] w-[420px] h-[420px] rounded-full bg-orange-500/15 blur-[130px] pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
        {/* Copy centralizada */}
        <div className="flex flex-col items-center">
          {/* Boas-vindas com a logo em destaque animado */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex flex-col items-center"
          >
            {/* Bem-vindo em loop: mão acenando + letras em onda */}
            <p
              aria-label="Bem-vindo ao"
              className="text-brand-accent font-black uppercase text-sm md:text-base mb-4 flex items-center gap-2 tracking-[0.35em]"
            >
              <motion.span
                aria-hidden
                animate={{ rotate: [0, 20, -8, 20, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
                style={{ originX: 0.7, originY: 0.7 }}
                className="inline-block text-lg md:text-xl tracking-normal"
              >
                👋
              </motion.span>
              <span aria-hidden className="flex">
                {'BEM-VINDO AO'.split('').map((letra, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -9, 0], opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 0.75, delay: i * 0.07, repeat: Infinity, repeatDelay: 1.7, ease: 'easeInOut' }}
                    className="inline-block"
                  >
                    {letra === ' ' ? '\u00A0' : letra}
                  </motion.span>
                ))}
              </span>
            </p>

            {/* Logomarca 3D flutuante: gira em Y/X com camadas de extrusão, brilho varrendo e sombra no chão */}
            <div className="relative" style={{ perspective: 1000 }}>
              <motion.div
                animate={{ rotateY: [-16, 16, -16], rotateX: [7, -5, 7], y: [0, -14, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-[320px] sm:w-[400px] lg:w-[460px] max-w-full"
              >
                <img
                  src="/logo-sonho-studio.png" alt="" aria-hidden
                  style={{ transform: 'translateZ(-28px) translate(12px, 14px)' }}
                  className="absolute inset-0 w-full h-auto opacity-35 blur-[1px] [filter:brightness(0)_sepia(1)_saturate(6)_hue-rotate(8deg)]"
                />
                <img
                  src="/logo-sonho-studio.png" alt="" aria-hidden
                  style={{ transform: 'translateZ(-14px) translate(6px, 7px)' }}
                  className="absolute inset-0 w-full h-auto opacity-55 [filter:brightness(0)_sepia(1)_saturate(6)_hue-rotate(8deg)]"
                />
                <img
                  src="/logo-sonho-studio.png" alt="Sonho Studio"
                  style={{ transform: 'translateZ(34px)' }}
                  className="relative w-full h-auto drop-shadow-[0_18px_34px_rgba(255,215,0,0.35)]"
                />
                {/* Brilho varrendo a logo, recortado pelo formato dela */}
                <div
                  aria-hidden
                  style={{
                    transform: 'translateZ(40px)',
                    maskImage: 'url(/logo-sonho-studio.png)',
                    WebkitMaskImage: 'url(/logo-sonho-studio.png)',
                    maskSize: 'contain', WebkitMaskSize: 'contain',
                    maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center', WebkitMaskPosition: 'center',
                  }}
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                >
                  <motion.div
                    animate={{ x: ['-180%', '480%'] }}
                    transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-1/4 -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent"
                  />
                </div>
              </motion.div>
              {/* Sombra/glow no chão acompanhando a flutuação */}
              <motion.div
                aria-hidden
                animate={{ scaleX: [1, 0.8, 1], opacity: [0.5, 0.28, 0.5] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto mt-6 h-5 w-64 max-w-[70%] rounded-[100%] bg-brand-accent/30 blur-xl"
              />
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-[3px] w-56 mt-4 rounded-full bg-gradient-to-r from-transparent via-brand-accent to-transparent origin-center"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 border border-brand-accent/40 px-4 py-1.5 rounded-full text-[11px] font-black tracking-widest mb-6 bg-brand-accent/10 text-brand-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent" />
            </span>
            VÍDEOS E IMAGENS COM IA PARA PEQUENOS NEGÓCIOS
          </motion.div>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-heading font-black leading-[1.04] mb-6 text-brand-light uppercase tracking-tight">
            {['Seu produto'].map((linha, i) => (
              <motion.span
                key={linha}
                initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {linha}
              </motion.span>
            ))}
            <span className="block h-[1.08em] relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PALAVRAS[palavra]}
                  initial={{ y: '105%', rotate: 2 }} animate={{ y: 0, rotate: 0 }} exit={{ y: '-105%', rotate: -2 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-shine-text absolute inset-x-0 top-0 whitespace-nowrap text-center"
                >
                  {PALAVRAS[palavra]}
                </motion.span>
              </AnimatePresence>
            </span>
            <motion.span
              initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Sem você gravar nada.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-300 mb-9 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Objeto falante, gancho nos 2 primeiros segundos, narração natural e legenda queimada —
            vídeos curtos e imagens profissionais com IA a partir das fotos dos seus produtos,
            prontos para Instagram, TikTok, Shopee Vídeos e WhatsApp.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-7 justify-center items-center"
          >
            <motion.div animate={{ scale: [1, 1.035, 1] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
              <Link
                id="hero-cta-orcamento"
                to="/orcamento?pacote=video-teste"
                className="bg-brand-accent shadow-[0_0_28px_rgba(255,215,0,0.45)] hover:shadow-[0_0_44px_rgba(255,215,0,0.65)] text-[#0a0a0a] px-8 py-4 rounded-full font-black flex justify-center items-center gap-2 transition-shadow text-lg"
              >
                VÍDEO TESTE — R$ 47 <ArrowRight size={20} />
              </Link>
            </motion.div>
            <Link
              id="hero-cta-pacotes"
              to="/pacotes"
              className="bg-white/10 hover:bg-white/15 border border-brand-accent/40 text-brand-light px-8 py-4 rounded-full font-semibold flex justify-center items-center gap-2 transition-all text-lg group"
            >
              <Clapperboard size={18} className="text-brand-accent group-hover:scale-110 transition-transform" />
              VER PACOTES
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-gray-400"
          >
            <span className="flex items-center gap-1.5"><Clock size={16} className="text-brand-accent" /> Teste em até 48h</span>
            <span className="flex items-center gap-1.5"><Sparkles size={16} className="text-brand-accent" /> 174 criações na galeria</span>
            <span className="flex items-center gap-1.5"><Globe size={16} className="text-brand-accent" /> Projetos próprios no ar</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-brand-accent" /> Sem fidelidade</span>
          </motion.div>
        </div>

        {/* Palco motion graphics */}
        <div className="relative h-[520px] sm:h-[580px] select-none w-full max-w-3xl mt-14" aria-hidden>
          <Telefone
            src={FOTO_ESQUERDA}
            legenda="Publicidade com IA"
            alt=""
            delay={0.55}
            className="left-0 sm:left-2 top-16 w-[150px] sm:w-[185px] aspect-[9/16] -rotate-[9deg] opacity-95"
          />
          <Telefone
            src={FOTO_DIREITA}
            legenda="Objeto falante"
            alt=""
            delay={0.7}
            className="right-0 sm:right-2 top-20 w-[150px] sm:w-[185px] aspect-[9/16] rotate-[9deg] opacity-95"
          />

          {/* Celular central com legenda viva */}
          <motion.div
            initial={{ opacity: 0, y: 70, scale: 0.94 }}
            animate={{ opacity: 1, y: [0, -14, 0], scale: 1 }}
            transition={{
              opacity: { delay: 0.35, duration: 0.6 },
              scale: { delay: 0.35, duration: 0.6 },
              y: { delay: 1, duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute left-1/2 -translate-x-1/2 top-0 z-10 w-[238px] sm:w-[268px] aspect-[9/16] rounded-[2.1rem] border-[6px] border-[#2a2a2a] bg-black overflow-hidden shadow-[0_40px_90px_rgba(0,0,0,0.85),0_0_60px_rgba(255,215,0,0.22)]"
          >
            <motion.img
              src={FOTO_CENTRO}
              alt="Produto falante com IA em vídeo no celular, do nosso portfólio"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 6.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 to-transparent" />
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full" />
            <div className="absolute top-3.5 left-4 flex items-center gap-1.5 text-[11px] font-black text-white">
              <motion.span
                animate={{ opacity: [1, 0.15, 1] }} transition={{ duration: 1.1, repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"
              />
              REC
            </div>
            <div className="absolute top-3.5 right-4 text-[11px] font-black text-white/90">9:16</div>

            <motion.div
              animate={{ scale: [1, 1.14, 1], opacity: [0.95, 0.75, 0.95] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-brand-accent text-[#0a0a0a] flex items-center justify-center shadow-[0_0_34px_rgba(255,215,0,0.65)]"
            >
              <Play size={26} fill="currentColor" className="ml-1" />
            </motion.div>

            <div className="absolute inset-x-3 bottom-10 h-[52px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={LEGENDAS[legenda]}
                  initial={{ opacity: 0, y: 16, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.95 }}
                  transition={{ duration: 0.32, type: 'spring', bounce: 0.45 }}
                  className="bg-brand-accent text-[#0a0a0a] text-[14px] leading-tight font-black text-center px-3 py-2.5 rounded-xl shadow-xl"
                >
                  {LEGENDAS[legenda]}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/20">
              <div className="hero-progress-bar h-full bg-brand-accent" />
            </div>
          </motion.div>

          <Chip delay={1.05} className="left-0 sm:left-6 top-2 bg-white text-[#0a0a0a]">
            <Zap size={13} className="text-orange-500" /> Gancho 0–2s
          </Chip>
          <Chip delay={1.2} className="right-0 sm:right-4 top-6 bg-[#161616] text-brand-accent border border-brand-accent/50">
            <Sparkles size={13} /> Objeto falante
          </Chip>
          <Chip delay={1.35} className="left-0 sm:left-2 bottom-28 bg-[#161616] text-white border border-white/25">
            <Captions size={13} className="text-brand-accent" /> Legenda queimada
          </Chip>
          <Chip delay={1.5} className="right-0 sm:right-2 bottom-36 bg-brand-accent text-[#0a0a0a]">
            <BadgeCheck size={13} /> Teste R$ 47
          </Chip>

          {/* Waveform da narração */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-[3px] h-12">
            {[0.5, 0.9, 0.35, 1, 0.65, 0.45, 0.95, 0.55, 0.8, 0.4, 1, 0.6, 0.85, 0.38, 0.92, 0.52, 0.72, 0.44, 0.98, 0.58, 0.78, 0.42, 0.88, 0.5].map((h, i) => (
              <motion.span
                key={i}
                animate={{ scaleY: [h * 0.35, h, h * 0.45, h * 0.85, h * 0.35] }}
                transition={{ duration: 1.15, repeat: Infinity, delay: i * 0.055, ease: 'easeInOut' }}
                className="w-[5px] h-12 rounded-full bg-gradient-to-t from-brand-accent/50 to-brand-accent origin-bottom"
              />
            ))}
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[11px] font-black tracking-widest text-gray-500 uppercase whitespace-nowrap">
            Narração natural • Motion graphics
          </div>
        </div>
      </div>
    </section>
  );
}
