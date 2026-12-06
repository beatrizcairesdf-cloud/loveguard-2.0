import { useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  History,
  MessagesSquare,
  MessageCircleWarning,
  ScanFace,
  Lightbulb,
  CircleHelp,
  LockKeyhole,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLink } from "./shared";
import { appLink } from "./demo-navigation";
import { journeyDescription } from "./journey-rules";
import protection from "@/assets/love-protection.webp";
import relationships from "@/assets/love-relationships.webp";
import privacy from "@/assets/love-privacy.webp";
import social from "@/assets/love-social.webp";
const slides = [
  {
    image: protection,
    tag: "MAIS INFORMAÇÃO, MENOS RISCOS",
    title: "Seu coração merece proteção.",
    mobileTitle: "Proteção contra golpes virtuais",
    description: "Reconheça pedidos e promessas que merecem atenção.",
    to: "/desconfiometro",
  },
  {
    image: relationships,
    tag: "CONEXÕES CONSCIENTES",
    title: "Conecte-se. Sem abrir mão de você.",
    mobileTitle: "Converse com mais segurança",
    description: "Perceba quando alguém tenta apressar suas decisões.",
    to: "/simulador",
  },
  {
    image: privacy,
    tag: "SUA PRIVACIDADE IMPORTA",
    title: "Seus dados, seus limites.",
    mobileTitle: "Seus dados sob seu controle",
    description: "Pense antes de compartilhar informações pessoais.",
    to: "/privacidade",
  },
  {
    image: social,
    tag: "SEGURANÇA NAS REDES",
    title: "Compartilhe momentos. Não seus riscos.",
    mobileTitle: "Cuide do que compartilha",
    description: "Escolha quem pode ver suas informações nas redes.",
    to: "/ajuda",
  },
] as const;
const tips = [
  {
    title: "Vá no seu ritmo.",
    text: "Uma conexão saudável respeita seus limites. Desconfie de quem exige intimidade ou decisões rápidas.",
  },
  {
    title: "Dinheiro não é prova de amor.",
    text: "Pedidos de transferências por pessoas que você ainda não conhece merecem atenção. Não ceda à pressão.",
  },
  {
    title: "Encontro seguro, escolha consciente.",
    text: "Prefira um local público, avise alguém de confiança e mantenha seu próprio transporte.",
  },
  {
    title: "Seus códigos são só seus.",
    text: "Não compartilhe senhas ou códigos de autenticação, mesmo com quem parece confiável.",
  },
];
function slideSpacing(track: HTMLDivElement) {
  const first = track.children[0] as HTMLElement | undefined;
  const next = track.children[1] as HTMLElement | undefined;
  return first && next ? next.offsetLeft - first.offsetLeft : track.clientWidth;
}

export function Home({ demo = false }: { demo?: boolean }) {
  const rail = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [lastSlide, setLastSlide] = useState(slides.length - 1);
  const [tip, setTip] = useState(0);
  useEffect(() => {
    const track = rail.current;
    if (!track) return;
    const syncBounds = () => {
      const spacing = slideSpacing(track);
      if (spacing <= 0) return;
      const max = Math.round((track.scrollWidth - track.clientWidth) / spacing);
      setLastSlide(max);
      setSlide(Math.min(max, Math.round(track.scrollLeft / spacing)));
    };
    syncBounds();
    const observer = new ResizeObserver(syncBounds);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);
  function move(index: number) {
    const track = rail.current;
    if (!track) return;
    const target = Math.max(0, Math.min(index, lastSlide));
    track.scrollTo({
      left: target * slideSpacing(track),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  const currentTip = tips[tip] ?? tips[0];
  return (
    <>
      <div className="welcome-row">
        <span className="welcome-text">
          <Sparkles />
          Que bom ter você por aqui.
        </span>
        <Link {...appLink("/historico", demo)} className="small-link">
          <History />
          Meu histórico <ChevronRight />
        </Link>
      </div>
      <div className="home-heading">
        <h1>
          Conexões mais seguras começam com <em>escolhas conscientes.</em>
        </h1>
        <p>
          Conheça melhor os riscos, identifique sinais de alerta e proteja suas informações antes de
          se conectar.
        </p>
      </div>
      <section aria-label="Inspirações para conexões seguras">
        <div className="section-title carousel-heading">
          <h2>Mais cuidado em cada conexão</h2>
        </div>
        <div className="carousel-stage">
          <div
            className="carousel-controls"
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                move(slide + (event.key === "ArrowLeft" ? -1 : 1));
              }
            }}
          >
            <Button
              variant="outline"
              size="icon"
              aria-label="Ilustração anterior"
              onClick={() => move(slide - 1)}
              aria-disabled={slide === 0}
              aria-controls="guias-seguranca"
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Próxima ilustração"
              onClick={() => move(slide + 1)}
              aria-disabled={slide === lastSlide}
              aria-controls="guias-seguranca"
            >
              <ArrowRight />
            </Button>
          </div>
          <div
            id="guias-seguranca"
            className="carousel"
            ref={rail}
            onScroll={() => {
              const track = rail.current;
              if (!track) return;
              const spacing = slideSpacing(track);
              if (spacing > 0)
                setSlide(Math.min(lastSlide, Math.round(track.scrollLeft / spacing)));
            }}
          >
            {slides.map((s) => (
              <Link className="slide" key={s.title} {...appLink(s.to, demo)}>
                <img src={s.image} alt="" />
                <div className="slide-copy">
                  <small className="slide-desktop-label">{s.tag}</small>
                  <small className="slide-mobile-label">Guia rápido</small>
                  <h3>
                    <span className="slide-desktop-label">{s.title}</span>
                    <span className="slide-mobile-label">{s.mobileTitle}</span>
                  </h3>
                  <p className="slide-mobile-label">{s.description}</p>
                  <ArrowUpRight />
                </div>
              </Link>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">
          Ilustração {slide + 1} de {slides.length}: {slides[slide]?.mobileTitle}
        </p>
        <div className="carousel-dots" role="group" aria-label="Posição do carrossel">
          {slides.slice(0, lastSlide + 1).map((s, i) => (
            <Button
              key={s.title}
              variant="ghost"
              className={slide === i ? "selected" : ""}
              aria-label={`Ir para ilustração ${i + 1}: ${s.mobileTitle}`}
              aria-current={slide === i ? "true" : undefined}
              onClick={() => move(i)}
            />
          ))}
        </div>
      </section>
      <section className="journey-entry" aria-label="Jornada guiada">
        <Button className="journey-shortcut" asChild>
          <Link {...appLink("/jornada", demo)} aria-describedby="journey-intro">
            <Sparkles /> Jornada guiada <ArrowRight />
          </Link>
        </Button>
        <p id="journey-intro">{journeyDescription}</p>
      </section>
      <section className="quick-section" id="acesso-rapido">
        <div className="section-title">
          <div>
            <h2>Acesso rápido</h2>
            <p>Pequenas atitudes. Mais segurança para você.</p>
          </div>
          <Sparkles size={18} />
        </div>
        <div className="quick-grid">
          <ToolLink to="/simulador" icon={MessagesSquare} title="Simulador" demo={demo}>
            Pratique como identificar situações suspeitas em uma conversa.
          </ToolLink>
          <ToolLink
            to="/desconfiometro"
            icon={MessageCircleWarning}
            title="Desconfiômetro"
            tone="rose"
            demo={demo}
          >
            Analise mensagens e reconheça possíveis sinais de alerta.
          </ToolLink>
          <ToolLink
            to="/verificacao"
            icon={ScanFace}
            title="Verificação de Perfis"
            tone="rose"
            demo={demo}
          >
            Observe indicadores demonstrativos sobre perfis públicos.
          </ToolLink>
        </div>
      </section>
      <div className="home-bottom">
        <section>
          <div className="section-title">
            <h2>Dicas de Segurança</h2>
            <span className="small-link">Um cuidado por vez</span>
          </div>
          <div className="tip-band">
            <Lightbulb />
            <div aria-live="polite">
              <strong>{currentTip?.title}</strong>
              <p>{currentTip?.text}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Próxima dica"
              onClick={() => setTip((n) => (n + 1) % tips.length)}
            >
              <ArrowRight />
            </Button>
          </div>
        </section>
        <section>
          <div className="section-title">
            <h2>Você não precisa lidar com isso só.</h2>
          </div>
          <div className="support-links">
            <Link {...appLink("/ajuda", demo)}>
              <CircleHelp />
              <span>
                <strong>Central de Ajuda</strong>
                <small>Orientação e acolhimento para o próximo passo.</small>
              </span>
              <ChevronRight />
            </Link>
            <Link {...appLink("/privacidade", demo)}>
              <LockKeyhole />
              <span>
                <strong>Proteção de Privacidade</strong>
                <small>Cuide do que você compartilha.</small>
              </span>
              <ChevronRight />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
