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
  LifeBuoy,
  LockKeyhole,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLink } from "./shared";
import protection from "@/assets/love-protection.webp.asset.json";
import relationships from "@/assets/love-relationships.webp.asset.json";
import privacy from "@/assets/love-privacy.webp.asset.json";
import profiles from "@/assets/love-profiles.webp.asset.json";
import social from "@/assets/love-social.webp.asset.json";
const slides = [
  {
    image: protection.url,
    tag: "MAIS INFORMAÇÃO, MENOS RISCOS",
    title: "Seu coração merece proteção.",
    to: "/desconfiometro",
  },
  {
    image: relationships.url,
    tag: "CONEXÕES CONSCIENTES",
    title: "Conecte-se. Sem abrir mão de você.",
    to: "/simulador",
  },
  {
    image: privacy.url,
    tag: "SUA PRIVACIDADE IMPORTA",
    title: "Seus dados, seus limites.",
    to: "/privacidade",
  },
  {
    image: profiles.url,
    tag: "OLHE ALÉM DO PERFIL",
    title: "Observe os sinais com calma.",
    to: "/verificacao",
  },
  {
    image: social.url,
    tag: "SEGURANÇA NAS REDES",
    title: "Compartilhe momentos. Não seus riscos.",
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
export function Home() {
  const rail = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [tip, setTip] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTip((n) => (n + 1) % tips.length), 12000);
    return () => clearInterval(id);
  }, []);
  function move(index: number) {
    const target = Math.max(0, Math.min(index, 4));
    const child = rail.current?.children.item(target);
    if (child instanceof HTMLElement && rail.current)
      rail.current.scrollTo({
        left: child.offsetLeft - (rail.current.children.item(0) as HTMLElement).offsetLeft,
        behavior: "smooth",
      });
    setSlide(target);
  }
  const currentTip = tips[tip] ?? tips[0];
  return (
    <>
      <div className="welcome-row">
        <span className="welcome-text">
          <Sparkles />
          Que bom ter você por aqui.
        </span>
        <Link to="/historico" className="small-link">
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
      <Button variant="outline" className="journey-shortcut" asChild>
        <Link to="/jornada">
          <Sparkles /> Jornada guiada <ArrowRight />
        </Link>
      </Button>
      <section aria-label="Inspirações para conexões seguras">
        <div className="section-title">
          <h2>Mais cuidado em cada conexão</h2>
          <div className="carousel-controls">
            <Button
              variant="outline"
              size="icon"
              aria-label="Ilustração anterior"
              onClick={() => move(slide - 1)}
              disabled={slide === 0}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Próxima ilustração"
              onClick={() => move(slide + 1)}
              disabled={slide === 4}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
        <div
          className="carousel"
          ref={rail}
          onScroll={() => {
            const el = rail.current;
            const first = el?.children.item(0);
            if (el && first instanceof HTMLElement)
              setSlide(
                Math.min(
                  4,
                  Math.round(
                    el.scrollLeft / (first.clientWidth + (window.innerWidth <= 760 ? 12 : 18)),
                  ),
                ),
              );
          }}
        >
          {slides.map((s) => (
            <Link className="slide" key={s.title} to={s.to}>
              <img
                src={s.image}
                alt={`${s.tag.toLowerCase()}: ilustração de mulher sem traços faciais`}
              />
              <div className="slide-copy">
                <small>{s.tag}</small>
                <h3>{s.title}</h3>
                <ArrowUpRight />
              </div>
            </Link>
          ))}
        </div>
        <div className="carousel-dots" aria-label="Posição do carrossel">
          {slides.map((s, i) => (
            <Button
              key={s.title}
              variant="ghost"
              className={slide === i ? "selected" : ""}
              aria-label={`Ir para ilustração ${i + 1}`}
              aria-current={slide === i}
              onClick={() => move(i)}
            />
          ))}
        </div>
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
          <ToolLink to="/simulador" icon={MessagesSquare} title="Simulador">
            Pratique como identificar situações suspeitas em uma conversa.
          </ToolLink>
          <ToolLink
            to="/desconfiometro"
            icon={MessageCircleWarning}
            title="Desconfiômetro"
            tone="rose"
          >
            Analise mensagens e reconheça possíveis sinais de alerta.
          </ToolLink>
          <ToolLink to="/verificacao" icon={ScanFace} title="Verificação de Perfis" tone="green">
            Confira indicadores que merecem um olhar mais atento.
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
            <div>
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
            <Link to="/ajuda">
              <LifeBuoy />
              <span>
                <strong>Central de Ajuda</strong>
                <small>Orientação e acolhimento para o próximo passo.</small>
              </span>
              <ChevronRight />
            </Link>
            <Link to="/privacidade">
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
