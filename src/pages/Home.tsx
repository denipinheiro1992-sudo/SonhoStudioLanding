import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Globe, ShieldCheck, CheckCircle2, ChevronDown, Sparkles, Monitor, Clapperboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { packages } from '../config/packages';
import { agencyConfig } from '../config/agency';
import { serviceImages } from '../config/images';
import { GaleriaResultados } from '../components/GaleriaResultados';
import fotoInstrutor from '../assets/images/foto-instrutor-1.jpeg';
import fotoVinicius from '../assets/images/foto-instrutor-2.jpeg';

export function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Prova real: projetos próprios no ar (ainda sem depoimento de cliente).
  const proofProjects = [
    {
      name: "Curioso Mapeado",
      role: "Canal próprio • Vídeos com mapa animado",
      comment: "Geografia e história explicadas em vídeo curto com mapa animado, motion graphics e narração — o mesmo padrão de animação que aplicamos nos vídeos dos clientes.",
      emoji: "🗺️",
      href: "https://www.instagram.com/curiosomapeado/"
    },
    {
      name: "Casa Mapeada",
      role: "Canal próprio • Vídeos de produto",
      comment: "Vídeos curtos de organização e produtos para casa, com antes/depois, gancho forte e legenda — produzidos sem filmagem, a partir de imagem e roteiro.",
      emoji: "🏠",
      href: "https://www.instagram.com/casamapeada/"
    },
    {
      name: "Sonho Objeto",
      role: "Projeto próprio • Vídeos com IA",
      comment: "Objetos falantes criados com IA: é o nosso laboratório público de vídeo curto — personagem, voz, legenda e gancho, o mesmo formato que adaptamos para o produto da sua loja.",
      emoji: "🍓",
      href: "https://www.instagram.com/sonhobjeto/"
    }
  ];

  const faqs = [
    {
      question: "🎬 Preciso gravar vídeo ou aparecer?",
      answer: "Não. Produzimos os vídeos com IA a partir das fotos ou do link dos seus produtos: roteiro, narração natural, animação, legenda e capa. Você só aprova e posta. Filmagem presencial, se um dia quiser, é orçada à parte."
    },
    {
      question: "⏱️ Em quanto tempo fica pronto?",
      answer: "O vídeo teste é entregue em até 48h úteis. Os pacotes mensais são entregues em lotes semanais e o pack de imagens em até 3 dias úteis. Se também quiser site ou landing page: primeira versão em até 5 dias úteis."
    },
    {
      question: "💳 Como funciona o pagamento?",
      answer: "Via Pix. Vídeo teste, pack de imagens e mensalidades são pagos antecipados; site é 50% para começar e 50% na entrega. Fechando um pacote em até 7 dias, os R$ 47 do vídeo teste são abatidos. Sem fidelidade nos pacotes mensais."
    },
    {
      question: "📈 Vocês garantem venda ou viralização?",
      answer: "Não — e desconfie de quem garante. O que garantimos é vídeo e imagem profissionais, com gancho forte, constância e entrega no prazo. Venda depende também de produto, preço e oferta; nosso trabalho é fazer seu negócio ser visto e entendido."
    },
    {
      question: "🌐 O site fica no meu nome?",
      answer: "Sim. Sempre que possível, domínio e contas ficam no seu nome e você recebe os acessos. Manutenção mensal é opcional, não é fidelidade escondida."
    },
    {
      question: "🔄 E se eu não gostar do resultado?",
      answer: "É para isso que existe o vídeo teste de R$ 47 (e o pack de imagens de R$ 147): você vê o padrão no seu produto antes de qualquer pacote. Nos pacotes, 1 rodada de ajustes por entrega está incluída."
    }
  ];

  return (
    <div id="home-page-container" className="flex flex-col">
      {/* HERO SECTION */}
      <section id="hero-section" className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-brand-dark min-h-[640px] flex items-center">
        {/* Fundo de imagens/ilustrações ocupando toda a extensão da seção Hero */}
        <div
          id="hero-services-bg-backdrop"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none"
        >
          {/* Grade/Mosaico abrangente preenchendo toda a seção */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 w-full h-full opacity-60 md:opacity-65 transform -rotate-1 scale-105 filter saturate-125 contrast-105">
            <div className="space-y-3 sm:space-y-4">
              <img src={serviceImages.iaVideoProduto} alt="" className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.iaImagemAntesDepois} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.iaVideosMensais} alt="" className="w-full h-40 sm:h-48 object-cover rounded-2xl border border-white/10 shadow-xl" />
            </div>
            <div className="space-y-3 sm:space-y-4 -mt-8">
              <img src={serviceImages.iaConteudoCompleto} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.provaVideoReal1} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.provaVideoReal2} alt="" className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-white/10 shadow-xl" />
            </div>
            <div className="space-y-3 sm:space-y-4">
              <img src={serviceImages.iaVideoProduto} alt="" className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.iaImagemAntesDepois} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.iaVideosMensais} alt="" className="w-full h-40 sm:h-48 object-cover rounded-2xl border border-white/10 shadow-xl" />
            </div>
            <div className="hidden sm:block space-y-3 sm:space-y-4 -mt-6">
              <img src={serviceImages.iaConteudoCompleto} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.provaVideoReal1} alt="" className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.provaVideoReal2} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
            </div>
            <div className="hidden lg:block space-y-3 sm:space-y-4">
              <img src={serviceImages.iaVideoProduto} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.iaImagemAntesDepois} alt="" className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-white/10 shadow-xl" />
              <img src={serviceImages.iaVideosMensais} alt="" className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-white/10 shadow-xl" />
            </div>
          </div>

          {/* Gradientes para garantir contraste impecável e transição suave */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-transparent to-brand-dark"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <div className="inline-block border border-brand-accent/30 px-4 py-1.5 rounded-full text-xs font-black tracking-widest mb-6 bg-brand-accent/10 text-brand-accent">
                VÍDEOS E IMAGENS COM IA PARA PEQUENOS NEGÓCIOS
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-black leading-[1.1] mb-6 text-brand-light uppercase tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                VÍDEO E IMAGEM QUE VENDEM.<br />
                SEM ESTÚDIO, SEM EQUIPE.<br />
                <span className="text-brand-accent inline-block">SEM VOCÊ GRAVAR NADA.</span>
              </h1>
              <p className="text-lg md:text-2xl text-white mb-10 max-w-xl leading-relaxed text-pretty font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                Produzimos vídeos curtos e imagens profissionais com IA a partir das fotos dos seus produtos — prontos para Instagram, TikTok, Shopee Vídeos e WhatsApp. E se precisar, montamos a página para fechar a venda.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Link
                  id="hero-cta-orcamento"
                  to="/orcamento?pacote=video-teste"
                  className="bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:scale-105 hover:bg-brand-accent-hover text-[#0a0a0a] px-8 py-4 rounded-full font-semibold flex justify-center items-center gap-2 transition-all text-lg"
                >
                  VÍDEO TESTE — R$ 47
                  <ArrowRight size={20} />
                </Link>
                <Link
                  id="hero-cta-pacotes"
                  to="/pacotes"
                  className="bg-white/10 hover:bg-white/15 border border-brand-accent/40 text-brand-light px-8 py-4 rounded-full font-semibold flex justify-center items-center gap-2 transition-all text-lg group"
                >
                  <Clapperboard size={18} className="text-brand-accent group-hover:scale-110 transition-transform" />
                  VER PACOTES
                </Link>
                <Link
                  id="hero-cta-precos"
                  to="/precos"
                  className="bg-transparent border border-white text-brand-light hover:bg-[#111111] hover:text-[#0a0a0a] px-6 py-4 rounded-full font-semibold flex justify-center items-center transition-colors text-base"
                >
                  VER PREÇOS
                </Link>
              </div>

              <div className="flex items-center gap-4 text-sm font-medium text-gray-400 mb-8">
                <div className="flex items-center gap-1.5"><Globe size={16} /> Projetos próprios no ar</div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
                <div className="flex items-center gap-1.5"><ShieldCheck size={16} /> Atendimento Brasil</div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
                <div className="flex items-center gap-1.5"><Clock size={16} /> Vídeo teste em até 48h</div>
              </div>

              {/* Opções Rápidas da Hero */}
              <div className="pt-2 border-t border-white/10">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Comece por aqui:</p>
                <div className="flex flex-wrap gap-2">
                  <Link to="/orcamento?pacote=video-teste" className="bg-white/5 hover:bg-brand-accent hover:text-[#0a0a0a] text-brand-light text-xs font-bold px-4 py-2 rounded-full border border-white/10 transition-colors">
                    🎬 Vídeo teste com IA — R$ 47
                  </Link>
                  <Link to="/servicos?filter=Vídeos com IA" className="bg-white/5 hover:bg-brand-accent hover:text-[#0a0a0a] text-brand-light text-xs font-bold px-4 py-2 rounded-full border border-white/10 transition-colors">
                    📱 Pacotes mensais de vídeo
                  </Link>
                  <Link to="/servicos?filter=Imagens com IA" className="bg-white/5 hover:bg-brand-accent hover:text-[#0a0a0a] text-brand-light text-xs font-bold px-4 py-2 rounded-full border border-white/10 transition-colors">
                    🖼️ Imagens de produto com IA
                  </Link>
                  <Link to="/portfolio" className="bg-white/5 hover:bg-brand-accent hover:text-[#0a0a0a] text-brand-light text-xs font-bold px-4 py-2 rounded-full border border-white/10 transition-colors">
                    ⭐ Projetos no ar
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* OPÇÕES PRINCIPAIS ABAIXO DA HERO (CARROSSEL COM SCROLL LENTO PARA A DIREITA) */}
      <section id="explore-shortcuts" className="py-20 bg-[#0e0e0e] border-y border-white/10 relative overflow-hidden">
        {/* Estilo para animação de scroll contínuo para a direita com pausa no hover */}
        <style>{`
          @keyframes marqueeRight {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0%); }
          }
          .animate-marquee-right {
            display: flex;
            width: max-content;
            animation: marqueeRight 42s linear infinite;
          }
          .animate-marquee-right:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="container mx-auto px-4 md:px-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/30 mb-3">
                <Sparkles size={14} /> EXPLORE O SITE
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-black text-brand-light uppercase tracking-tight">
                ESCOLHA UMA OPÇÃO PARA COMEÇAR
              </h2>
            </div>
            <p className="text-sm font-medium text-gray-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
              Passe o mouse sobre qualquer card para pausar o carrossel
            </p>
          </motion.div>
        </div>

        {/* Esteira contínua scrolando suavemente para a direita com gradientes laterais */}
        <div className="relative w-full overflow-hidden">
          {/* Sombras laterais para transição suave */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#0e0e0e] to-transparent z-20" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#0e0e0e] to-transparent z-20" />

          {/* Faixa de Cards com Animação para a Direita */}
          <div className="animate-marquee-right flex gap-5 py-3">
            {[
              {
                to: "/servicos",
                icon: "🛠️",
                badge: "Soluções Digitais",
                title: "SERVIÇOS",
                desc: "Foco principal: criação de vídeos e imagens com IA para pequenos negócios. Site entra como complemento, quando você precisa.",
                image: serviceImages.iaVideosMensais,
                btnText: "Ver Serviços",
              },
              {
                to: "/precos",
                icon: "🏷️",
                badge: "Valores Transparentes",
                title: "PREÇOS",
                desc: "Preço aberto, sem reunião para descobrir valor: vídeo teste de R$ 47, imagens a partir de R$ 147 e pacotes mensais a partir de R$ 497.",
                image: serviceImages.iaImagemAntesDepois,
                btnText: "Consultar Tabela",
              },
              {
                to: "/pacotes",
                icon: "📦",
                badge: "Vídeos + Imagens com IA",
                title: "PACOTES",
                desc: "Vídeo teste de R$ 47, pack de imagens e pacotes mensais de conteúdo — comece pequeno e cresça com constância.",
                image: serviceImages.iaConteudoCompleto,
                btnText: "Conhecer Pacotes",
              },
              {
                to: "/portfolio",
                icon: "⭐",
                badge: "Projetos no ar",
                title: "PORTFÓLIO",
                desc: "Canais e páginas próprios publicados: a gente testa no nosso negócio antes de vender para o seu.",
                image: serviceImages.provaVideoReal1,
                btnText: "Ver Portfólio",
              },
              {
                to: "#about-section",
                icon: "💡",
                badge: "Quem produz",
                title: "SOBRE NÓS",
                desc: "Conheça quem produz seus vídeos e imagens com IA, sem jargão e sem reunião interminável.",
                image: serviceImages.equipeSonhoStudio,
                btnText: "Conhecer a equipe",
              },
              {
                to: "/orcamento",
                icon: "🚀",
                badge: "Proposta Express 24h",
                title: "ORÇAMENTO",
                desc: "Conte o que precisa e receba escopo, valor e prazo claros — ou comece direto pelo vídeo teste de R$ 47.",
                image: serviceImages.iaVideoProduto,
                btnText: "Pedir Orçamento",
                isAccent: true,
              },
            ].concat([
              {
                to: "/servicos",
                icon: "🛠️",
                badge: "Soluções Digitais",
                title: "SERVIÇOS",
                desc: "Foco principal: criação de vídeos e imagens com IA para pequenos negócios. Site entra como complemento, quando você precisa.",
                image: serviceImages.iaVideosMensais,
                btnText: "Ver Serviços",
              },
              {
                to: "/precos",
                icon: "🏷️",
                badge: "Valores Transparentes",
                title: "PREÇOS",
                desc: "Preço aberto, sem reunião para descobrir valor: vídeo teste de R$ 47, imagens a partir de R$ 147 e pacotes mensais a partir de R$ 497.",
                image: serviceImages.iaImagemAntesDepois,
                btnText: "Consultar Tabela",
              },
              {
                to: "/pacotes",
                icon: "📦",
                badge: "Vídeos + Imagens com IA",
                title: "PACOTES",
                desc: "Vídeo teste de R$ 47, pack de imagens e pacotes mensais de conteúdo — comece pequeno e cresça com constância.",
                image: serviceImages.iaConteudoCompleto,
                btnText: "Conhecer Pacotes",
              },
              {
                to: "/portfolio",
                icon: "⭐",
                badge: "Projetos no ar",
                title: "PORTFÓLIO",
                desc: "Canais e páginas próprios publicados: a gente testa no nosso negócio antes de vender para o seu.",
                image: serviceImages.provaVideoReal1,
                btnText: "Ver Portfólio",
              },
              {
                to: "#about-section",
                icon: "💡",
                badge: "Quem produz",
                title: "SOBRE NÓS",
                desc: "Conheça quem produz seus vídeos e imagens com IA, sem jargão e sem reunião interminável.",
                image: serviceImages.equipeSonhoStudio,
                btnText: "Conhecer a equipe",
              },
              {
                to: "/orcamento",
                icon: "🚀",
                badge: "Proposta Express 24h",
                title: "ORÇAMENTO",
                desc: "Conte o que precisa e receba escopo, valor e prazo claros — ou comece direto pelo vídeo teste de R$ 47.",
                image: serviceImages.iaVideoProduto,
                btnText: "Pedir Orçamento",
                isAccent: true,
              },
            ]).map((item, idx) => {
              const CardContent = (
                <div className="relative w-[300px] sm:w-[330px] h-[370px] rounded-2xl overflow-hidden border border-white/15 hover:border-brand-accent bg-[#151515] p-6 flex flex-col justify-between transition-all duration-500 group shadow-xl hover:shadow-[0_0_30px_rgba(255,215,0,0.35)] hover:-translate-y-1 select-none">
                  {/* Imagem ilustrativa de fundo fiel à opção */}
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-65 group-hover:opacity-85 filter saturate-115 contrast-105"
                  />
                  
                  {/* Gradiente escuro para contraste impecável */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/75 to-black/25" />

                  {/* Linha de brilho amarela superior no hover */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Topo do Card: Badge de Categoria */}
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black tracking-wider uppercase bg-black/70 border border-brand-accent/50 text-brand-accent backdrop-blur-md shadow-[0_0_12px_rgba(255,215,0,0.25)]">
                      <span>{item.icon}</span>
                      <span>{item.badge}</span>
                    </span>
                  </div>

                  {/* Base do Card: Título, Descrição e Botão com Sombra Amarela */}
                  <div className="relative z-10">
                    <h3 className="text-xl font-heading font-black text-white group-hover:text-brand-accent transition-colors tracking-tight uppercase mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed line-clamp-2 mb-5">
                      {item.desc}
                    </p>

                    {/* Botão com Sombra Amarela marcante */}
                    <div className="w-full py-3 px-4 rounded-xl bg-brand-accent text-[#0a0a0a] font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.45)] group-hover:shadow-[0_0_32px_rgba(255,215,0,0.85)] group-hover:bg-brand-accent-hover transition-all duration-300 border border-brand-accent">
                      <span>{item.btnText}</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </div>
              );

              return item.to.startsWith('#') ? (
                <a
                  key={`${item.title}-${idx}`}
                  href={item.to}
                  className="block shrink-0 focus:outline-none"
                >
                  {CardContent}
                </a>
              ) : (
                <Link
                  key={`${item.title}-${idx}`}
                  to={item.to}
                  className="block shrink-0 focus:outline-none"
                >
                  {CardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROVA DE VELOCIDADE */}
      <section id="speed-proof" className="bg-[#111111] text-brand-light py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-black mb-4">DIGITAL SEM ENROLAÇÃO.</h2>
            <p className="text-gray-400 text-lg">Dois serviços, escopo claro e prazo curto — feito para pequeno negócio.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { num: "48h", label: "VÍDEO TESTE", desc: "Do pedido ao vídeo pronto" },
              { num: "3", label: "DIAS ÚTEIS", desc: "Pack de imagens de produto" },
              { num: "R$ 47", label: "PARA COMEÇAR", desc: "Vídeo teste abatido do pacote" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="p-6"
              >
                <div className="text-5xl md:text-6xl font-heading font-black text-brand-accent mb-2">{stat.num}</div>
                <div className="text-xl font-black mb-1">{stat.label}</div>
                <div className="text-gray-400">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] py-4 overflow-hidden border-y border-brand-accent-dark">
        <div className="whitespace-nowrap flex font-heading font-black text-lg md:text-xl text-brand-light tracking-widest uppercase">
          <motion.div
            animate={{ x: [0, -1035] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex gap-4"
          >
            <span>VÍDEOS COM IA • IMAGENS DE PRODUTO • OBJETOS FALANTES • REELS • TIKTOK • SHOPEE VÍDEOS • ARTES PARA REDES SOCIAIS • </span>
            <span>VÍDEOS COM IA • IMAGENS DE PRODUTO • OBJETOS FALANTES • REELS • TIKTOK • SHOPEE VÍDEOS • ARTES PARA REDES SOCIAIS • </span>
            <span>VÍDEOS COM IA • IMAGENS DE PRODUTO • OBJETOS FALANTES • REELS • TIKTOK • SHOPEE VÍDEOS • ARTES PARA REDES SOCIAIS • </span>
          </motion.div>
        </div>
      </div>

      {/* PROBLEMA */}
      <section id="problems-section" className="py-24 bg-brand-dark">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-6 text-balance">
              SEU NEGÓCIO É BOM.<br />
              <span className="text-gray-400">MAS O DIGITAL ESTÁ CONTANDO ESSA HISTÓRIA?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              "Instagram sem vídeo que segure o dedo de quem rola o feed.",
              "Produto bom, mas ninguém entende em 30 segundos.",
              "Foto de produto amadora, escura e sem graça.",
              "Cliente pede preço e some porque não achou nada profissional.",
              "Sem tempo (nem vontade) de gravar vídeo toda semana.",
              "Concorrente postando todo dia enquanto você posta quando dá.",
            ].map((problem, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/5 p-6 rounded-lg border border-white/5 flex items-start gap-4 hover:border-white/15 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)] flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                </div>
                <p className="font-medium text-lg text-brand-light/80">{problem}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="text-2xl font-heading font-black mb-8">É exatamente aí que entramos.</p>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 bg-[#111111] text-brand-light hover:text-[#0a0a0a] px-8 py-4 rounded-full font-semibold hover:bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:scale-105 transition-all"
            >
              QUERO VÍDEO E IMAGEM QUE VENDEM
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO POR SEGMENTO */}
      <section id="segments-section" className="py-24 bg-brand-dark border-b border-white/20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              O QUE PODEMOS FAZER<br />PELO SEU NEGÓCIO?
            </h2>
            <p className="text-lg text-gray-400">O mesmo foco — vídeo e imagem com IA — aplicado à realidade do seu mercado.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Restaurantes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/5 p-6 rounded-2xl border border-white/20 hover:border-brand-accent transition-all group flex flex-col"
            >
              <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-black/40 border border-white/10 relative">
                <img
                  src={serviceImages.cardapioDigitalBurger}
                  alt="Restaurantes e comida"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent"></div>
                <span className="absolute bottom-2.5 left-3 bg-[#111111]/80 backdrop-blur-xs text-xs font-bold text-brand-accent px-2.5 py-1 rounded border border-white/10">
                  RESTAURANTES & COMIDA
                </span>
              </div>
              <h3 className="text-2xl font-heading font-black mb-4 group-hover:text-brand-accent transition-colors">RESTAURANTES & DELIVERY</h3>
              <ul className="space-y-3 mb-8 flex-1">
                {['Cardápio digital com QR Code', 'Página de pedidos no WhatsApp', 'Vídeos dos pratos com IA', 'Vídeo de promoção da semana'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-brand-light/80 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)]"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/orcamento?pacote=site-mais-videos" className="font-black text-brand-light hover:text-brand-accent inline-flex items-center gap-2 mt-auto">
                SOLUÇÕES PARA RESTAURANTE <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Clínicas */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/5 p-6 rounded-2xl border border-white/20 hover:border-brand-accent transition-all group flex flex-col"
            >
              <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-black/40 border border-white/10 relative">
                <img
                  src={serviceImages.iaConteudoCompleto}
                  alt="Clínicas e Profissionais"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent"></div>
                <span className="absolute bottom-2.5 left-3 bg-[#111111]/80 backdrop-blur-xs text-xs font-bold text-brand-accent px-2.5 py-1 rounded border border-white/10">
                  SAÚDE & ESTÉTICA
                </span>
              </div>
              <h3 className="text-2xl font-heading font-black mb-4 group-hover:text-brand-accent transition-colors">CLÍNICAS & PROFISSIONAIS</h3>
              <ul className="space-y-3 mb-8 flex-1">
                {['Site ou landing page profissional', 'Botão de agendamento no WhatsApp', 'Vídeos explicando serviços com IA', 'Vídeos de dúvidas frequentes'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-brand-light/80 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)]"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/orcamento?pacote=site-presenca-local" className="font-black text-brand-light hover:text-brand-accent inline-flex items-center gap-2 mt-auto">
                SOLUÇÕES PARA CLÍNICAS <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Comércio */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/5 p-6 rounded-2xl border border-white/20 hover:border-brand-accent transition-all group flex flex-col"
            >
              <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-black/40 border border-white/10 relative">
                <img
                  src={serviceImages.iaVideosMensais}
                  alt="Lojas e Comércio Local"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent"></div>
                <span className="absolute bottom-2.5 left-3 bg-[#111111]/80 backdrop-blur-xs text-xs font-bold text-brand-accent px-2.5 py-1 rounded border border-white/10">
                  VAREJO & COMÉRCIO LOCAL
                </span>
              </div>
              <h3 className="text-2xl font-heading font-black mb-4 group-hover:text-brand-accent transition-colors">LOJAS & COMÉRCIO LOCAL</h3>
              <ul className="space-y-3 mb-8 flex-1">
                {['Site ou catálogo digital', 'Vídeos de produto com IA', 'Versão para Shopee Vídeos', 'Página de links para a bio'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-brand-light/80 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)]"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/orcamento?pacote=video-teste" className="font-black text-brand-light hover:text-brand-accent inline-flex items-center gap-2 mt-auto">
                COMEÇAR PELO VÍDEO TESTE <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PACOTES */}
      <section id="packages-preview" className="py-24 bg-white/5 border-y border-white/20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              COMECE PEQUENO.<br />CRESCA COM CONSTÂNCIA.
            </h2>
            <p className="text-lg text-gray-400">Vídeo teste de R$ 47 para conhecer o padrão, pack de imagens para vender melhor e pacote mensal para postar sempre.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.slice(0, 3).map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="bg-brand-dark p-8 rounded-xl border border-white/10 flex flex-col hover:border-brand-accent transition-colors relative"
              >
                {pkg.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#111111] text-brand-light text-xs font-black px-3 py-1 rounded-full whitespace-nowrap">
                    {pkg.badge}
                  </div>
                )}
                
                <h3 className="text-2xl font-heading font-black mb-2">{pkg.name}</h3>
                <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{pkg.description}</p>
                
                <div className="mb-6">
                  <div className="text-sm font-medium text-gray-400 mb-1">Por apenas</div>
                  <div className="text-4xl font-black font-heading">R$ {pkg.price}</div>
                  <div className="text-sm text-brand-accent font-medium mt-2">{pkg.deliveryTime}</div>
                </div>

                <div className="flex-1">
                  <div className="font-semibold text-sm mb-3">O que inclui:</div>
                  <ul className="space-y-3 mb-8">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <CheckCircle2 size={18} className="text-brand-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/orcamento?pacote=${pkg.id}`}
                  className="w-full text-center bg-[#111111] text-brand-light hover:text-[#0a0a0a] py-3 rounded-full font-semibold hover:bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:scale-105 transition-all mt-auto"
                >
                  ESCOLHER PACOTE
                </Link>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 text-center"
          >
            <Link to="/pacotes" className="inline-flex items-center gap-2 font-semibold text-brand-accent hover:text-brand-light transition-colors">
              Ver todos os pacotes <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* GALERIA DE RESULTADOS (SE VIRA AI) */}
      <GaleriaResultados />

      {/* CTA INTERMEDIÁRIO */}
      <section id="mid-cta-section" className="bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)] py-20 text-brand-light">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="container mx-auto px-4 md:px-6 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
            ENQUANTO VOCÊ PENSA,<br />SEU CONCORRENTE ESTÁ POSTANDO.
          </h2>
          <p className="text-xl font-medium mb-10 max-w-2xl mx-auto">
            Mande a foto de um produto e receba o vídeo teste em até 48h. Simples assim.
          </p>
          <a
            id="mid-cta-whatsapp"
            href={agencyConfig.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex bg-[#111111] text-brand-light px-8 py-4 rounded-full font-black text-lg hover:bg-white/10 hover:text-brand-light transition-all hover:scale-105 shadow-xl"
          >
            QUERO O VÍDEO TESTE — R$ 47
          </a>
        </motion.div>
      </section>

      {/* COMPARATIVO */}
      <section id="comparison-section" className="py-24 bg-brand-dark">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              FAZER SOZINHO OU RESOLVER?
            </h2>
            <p className="text-lg text-gray-400">Compare fazer sozinho, contratar agência tradicional ou resolver com a Sonho Studio.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto overflow-x-auto"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-4 border-b border-white/20 font-heading text-lg"></th>
                  <th className="p-4 border-b border-white/20 font-heading text-lg text-gray-400">Fazer Sozinho</th>
                  <th className="p-4 border-b border-white/20 font-heading text-lg text-gray-400">Agência Tradicional</th>
                  <th className="p-4 border-b border-brand-accent text-brand-accent font-heading text-xl">{agencyConfig.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {[
                  { feature: "Prazo de entrega", alone: "Semanas / Meses", trad: "Meses", us: "Vídeo em 48h • imagens em 3 dias" },
                  { feature: "Precisa gravar/aparecer?", alone: "Sim, toda semana", trad: "Depende da equipe", us: "Não: produzimos com IA" },
                  { feature: "Preço transparente", alone: "Não existe", trad: "Só após reuniões", us: "Tabela aberta" },
                  { feature: "Foco", alone: "N/A", trad: "De tudo um pouco", us: "Vídeos e imagens com IA" },
                  { feature: "Para começar", alone: "Aprender tudo do zero", trad: "Contrato e reunião", us: "Vídeo teste de R$ 47" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium text-brand-light">{row.feature}</td>
                    <td className="p-4 text-gray-400">{row.alone}</td>
                    <td className="p-4 text-gray-400">{row.trad}</td>
                    <td className="p-4 text-brand-light font-black">{row.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* PROVA REAL: PROJETOS PRÓPRIOS NO AR */}
      <section id="proof-section" className="py-24 bg-white/5 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-4 inline-block">
              ⭐ PROVA REAL
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              A GENTE TESTA NO NOSSO NEGÓCIO ANTES.
            </h2>
            <p className="text-lg text-gray-400">Sem depoimento inventado: estes são canais e projetos nossos, publicados e abertos para você conferir o padrão antes de contratar.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {proofProjects.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="bg-brand-dark p-8 rounded-2xl border border-white/10 relative flex flex-col justify-between group hover:border-brand-accent transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{t.emoji}</span>
                    <span className="text-[11px] font-black uppercase tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/30 px-2.5 py-1 rounded-full">No ar</span>
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">{t.comment}</p>
                </div>
                <div>
                  <div className="font-heading font-black text-brand-light text-lg">{t.name}</div>
                  <div className="text-xs text-gray-400 font-medium mb-3">{t.role}</div>
                  <a href={t.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-black text-brand-accent hover:text-brand-light transition-colors">
                    Ver projeto <ArrowRight size={15} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (PERGUNTAS FREQUENTES) COM SANFONAS EXPANSÍVEIS */}
      <section id="faq-section" className="py-24 bg-brand-dark border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <span className="bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-4 inline-block">
              ❓ FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              PERGUNTAS FREQUENTES
            </h2>
            <p className="text-lg text-gray-400">Tire suas dúvidas rapidamente antes de começar seu projeto.</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-6 text-left font-heading font-black text-lg md:text-xl flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown 
                      size={20} 
                      className={`text-brand-accent shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO SOBRE A AGÊNCIA (ESTÚDIO, PROCESSO E EQUIPE) */}
      <section id="about-section" className="py-24 bg-brand-dark border-t border-white/10 relative">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header da seção Sobre */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-4 inline-block">
              ✨ SOBRE A {agencyConfig.name.toUpperCase()}
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              QUEM SOMOS & COMO PRODUZIMOS
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              Somos um estúdio enxuto com um foco principal: criação de vídeos e imagens com IA para pequenos negócios venderem mais. Site a gente também monta, como complemento. Sem jargão, sem reunião interminável e sem você precisar gravar nada.
            </p>
          </motion.div>

          {/* STUDIO ENVIRONMENT SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white/5 rounded-2xl border border-white/20 p-8 md:p-12 overflow-hidden mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-brand-accent/20 text-brand-accent text-xs font-black px-3 py-1.5 rounded-full mb-4">
                  <Sparkles size={14} /> NOSSO PROCESSO COM IA
                </div>
                <h3 className="text-3xl md:text-4xl font-heading font-black mb-4">
                  DA FOTO DO PRODUTO AO VÍDEO PRONTO.
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Você manda foto ou link do produto. A gente escreve o roteiro com gancho, gera a cena e a narração com IA, anima, legenda e entrega o arquivo pronto para postar — o mesmo pipeline dos nossos canais Curioso Mapeado, Casa Mapeada e Sonho Objeto.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/30 p-4 rounded-xl border border-white/10">
                    <Monitor className="text-brand-accent mb-2" size={24} />
                    <h4 className="font-bold text-sm text-brand-light">Imagens com IA</h4>
                    <p className="text-xs text-gray-400">Design, texto de vendas e publicação</p>
                  </div>
                  <div className="bg-black/30 p-4 rounded-xl border border-white/10">
                    <Clapperboard className="text-brand-accent mb-2" size={24} />
                    <h4 className="font-bold text-sm text-brand-light">Vídeos com IA</h4>
                    <p className="text-xs text-gray-400">Roteiro, narração, animação e legenda</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/20 group">
                  <img
                    src={serviceImages.iaImagemAntesDepois}
                    alt="Imagens de produto com IA: antes e depois"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-xs text-[10px] font-bold text-brand-light px-2 py-1 rounded">
                    Imagens com IA
                  </div>
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/20 group">
                  <img
                    src={serviceImages.iaVideoProduto}
                    alt="Criação de vídeos com IA"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-xs text-[10px] font-bold text-brand-light px-2 py-1 rounded">
                    Criação de vídeos com IA
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* PROCESSO */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-24"
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-heading font-black mb-3">COMO FUNCIONA NOSSO PROCESSO</h3>
              <p className="text-gray-400 text-base">Da foto do produto ao vídeo e à imagem prontos para postar, sem enrolação.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { num: '01', title: 'VOCÊ CONTA O QUE PRECISA.', desc: 'Briefing rápido.' },
                { num: '02', title: 'NÓS DEFINIMOS O PLANO.', desc: 'Escopo, valor e prazo claros.' },
                { num: '03', title: 'A GENTE PRODUZ.', desc: 'Vídeo e/ou imagem com IA.' },
                { num: '04', title: 'VOCÊ APROVA.', desc: 'Rodada de ajustes conforme pacote.' },
                { num: '05', title: 'PUBLICAMOS.', desc: 'Seu novo ativo vai para o ar.' }
              ].map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-brand-accent transition-colors"
                >
                  <div className="text-brand-accent font-heading font-black text-3xl mb-3">{step.num}</div>
                  <h4 className="font-black text-brand-light mb-1.5 leading-tight text-sm">{step.title}</h4>
                  <p className="text-xs text-gray-400">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* EQUIPE / QUEM VAI ATENDER VOCÊ */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-heading font-black mb-3">QUEM VAI ATENDER VOCÊ</h3>
              <p className="text-gray-400 text-base">Os criadores por trás da {agencyConfig.name}.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Denison */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-10 rounded-2xl hover:border-brand-accent transition-all"
              >
                <div className="flex flex-col sm:flex-row gap-6 mb-6">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 bg-white/5 rounded-xl overflow-hidden shrink-0 flex items-center justify-center border border-white/20">
                    <img src={fotoInstrutor} alt="Denison Limeira" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-heading font-black text-brand-light mb-1">Denison Limeira</h4>
                    <p className="text-brand-accent font-semibold text-sm mb-2">Designer Gráfico, Instrutor & Especialista IA</p>
                    <div className="inline-block bg-white/10 px-3 py-1 text-xs font-bold text-gray-300 rounded-full">34 anos</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Profissional da área de Treinamento e Desenvolvimento Corporativo, com vários cursos na área de webdesign e gestão, além de aprender de forma autodidata ferramentas de edição e design desde 2005. Com mais de 15 anos de experiência em Customer Experience (CX), sendo 3 anos em T&D, desenvolvi mais de 500 profissionais em empresas como Starbucks, Subway e Atento, construindo uma base sólida para entender as necessidades reais das pessoas. Acredito que o conhecimento só ganha propósito quando compartilhado.
                </p>
              </motion.div>

              {/* Vinicius */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-10 rounded-2xl hover:border-brand-accent transition-all"
              >
                <div className="flex flex-col sm:flex-row gap-6 mb-6">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 bg-white/5 rounded-xl overflow-hidden shrink-0 flex items-center justify-center border border-white/20">
                    <img src={fotoVinicius} alt="Vinicius Cunha" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-heading font-black text-brand-light mb-1">Vinicius Cunha</h4>
                    <p className="text-brand-accent font-semibold text-sm mb-2">Cinegrafista, Produtor de Eventos & Videomaker</p>
                    <div className="inline-block bg-white/10 px-3 py-1 text-xs font-bold text-gray-300 rounded-full">22 anos</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Cinegrafista, fotógrafo, editor de vídeos e profissional em produção de eventos (casamentos, shows, corporativos) desde 2018. Falo inglês fluentemente desde os 8 anos de idade e possuo diversos cursos e conhecimento autodidata em design. Trabalhei atuando como Customer Experience (CX) na Meta (Facebook) em moderação de conteúdo e atendimento bilíngue para hóspedes e anfitriões do Airbnb, conciliando com prestação de serviços em produção de eventos corporativos, cinegrafista e fotógrafo.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="final-cta-section" className="py-32 bg-[#111111] text-brand-light">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="container mx-auto px-4 md:px-6 text-center max-w-3xl"
        >
          <h2 className="text-4xl md:text-6xl font-heading font-black mb-6">
            SEU PRÓXIMO CLIENTE<br />
            <span className="text-brand-accent">JÁ ESTÁ ONLINE.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Comece pelo vídeo teste de R$ 47 ou pelo pack de imagens de R$ 147. Em poucos dias seu negócio está postando com cara profissional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              id="final-cta-orcamento"
              to="/orcamento?pacote=video-teste"
              className="bg-brand-accent shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:scale-105 hover:bg-brand-accent-hover text-[#0a0a0a] px-8 py-4 rounded-full font-semibold text-lg transition-all"
            >
              VÍDEO TESTE — R$ 47
            </Link>
            <a
              id="final-cta-whatsapp"
              href={agencyConfig.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="bg-transparent border border-white text-brand-light hover:bg-white/5 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105"
            >
              CHAMAR NO WHATSAPP
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
