import { useState } from "react";
import { CircleHelp, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoNote, PageHeading } from "./shared";
const topics = [
  [
    "Acho que estou conversando com um golpista.",
    "Faça uma pausa e observe o contexto. Não envie dinheiro ou dados. Guarde evidências em um local privado, confira as informações por fontes independentes e considere bloquear ou denunciar pela plataforma. Um sinal isolado não comprova fraude.",
  ],
  [
    "A pessoa está pedindo dinheiro.",
    "Não faça transferências sob pressão. Emergências e promessas de devolução podem ser usadas para criar urgência. Se já transferiu, contate imediatamente seu banco pelos canais oficiais e pergunte sobre contestação e medidas de proteção.",
  ],
  [
    "Compartilhei informações pessoais e estou preocupado.",
    "Troque senhas expostas, encerre sessões desconhecidas e ative a autenticação em duas etapas. Se compartilhou dados bancários, fale com seu banco. Monitore acessos e não forneça novos códigos.",
  ],
  [
    "Recebi um link suspeito.",
    "Não abra nem forneça senhas. Confira o domínio por um canal oficial. Se já informou sua senha, altere-a no site legítimo, revise sessões e ative a autenticação em duas etapas.",
  ],
  [
    "Estou sendo pressionado ou ameaçado.",
    "Você não tem culpa e não precisa ceder. Procure alguém de confiança ou uma pessoa adulta de confiança, se for menor de idade. Se houver perigo imediato no Brasil, ligue 190; fora do Brasil, procure o serviço de emergência local. Não confronte a pessoa se isso aumentar o risco.",
  ],
  [
    "Quero denunciar ou bloquear alguém.",
    "Use as opções de denúncia e bloqueio no próprio aplicativo. Se for seguro, guarde evidências antes de bloquear, sem publicá-las. Em casos de ameaça ou possível crime, busque orientação das autoridades locais.",
  ],
  [
    "Marquei um encontro e estou inseguro.",
    "Você pode cancelar. Se decidir ir, escolha um local público, avise alguém de confiança, combine uma checagem e mantenha seu próprio transporte. Evite compartilhar seu endereço e não aceite pressão para mudar de local.",
  ],
] as const;
export function Help() {
  const [text, setText] = useState("");
  const [answer, setAnswer] = useState("");
  function respond() {
    const t = text.toLowerCase();
    const topic = /amea[cç]|perigo|viol[eê]n|medo/.test(t)
      ? topics[4]
      : /dinheiro|pix|transfer|banco/.test(t)
        ? topics[1]
        : /senha|cpf|dados|document/.test(t)
          ? topics[2]
          : /link|site/.test(t)
            ? topics[3]
            : /encontro|encontrar/.test(t)
              ? topics[6]
              : /denunci|bloque/.test(t)
                ? topics[5]
                : topics[0];
    setAnswer(topic[1]);
  }
  return (
    <div className="tool-layout">
      <PageHeading
        eyebrow="VOCÊ NÃO ESTÁ SÓ"
        title="Central de Ajuda"
        description="Acolhimento e orientações práticas para escolher seu próximo passo com mais segurança."
      />
      <div className="help-list">
        {topics.map(([title, detail]) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{detail}</p>
          </details>
        ))}
      </div>
      <label className="field-label" htmlFor="help-situation">
        Quer descrever o que está acontecendo?
      </label>
      <textarea
        id="help-situation"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setAnswer("");
        }}
        placeholder="Conte a situação sem incluir nomes, documentos ou outros dados pessoais…"
      />
      <DemoNote>
        Orientação demonstrativa por palavras-chave, sem IA. Seu relato não é armazenado nem
        enviado. Não substitui apoio profissional ou atendimento de emergência.
      </DemoNote>
      <Button disabled={!text.trim()} onClick={respond}>
        <CircleHelp />
        Receber orientação
      </Button>
      {answer && (
        <section className="result" aria-live="polite">
          <span className="eyebrow">ORIENTAÇÃO SIMULADA</span>
          <h2>Vamos cuidar de você primeiro.</h2>
          <p>{answer}</p>
          <p className="result-foot">
            Se houver perigo imediato, procure alguém de confiança e os serviços de emergência
            locais. No Brasil, 190 para a polícia e 192 para emergência médica.
          </p>
        </section>
      )}
      <div className="whatsapp-contact">
        <Button asChild className="whatsapp-button">
          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp — número fictício de demonstração"
            title="Número fictício de demonstração"
          >
            <MessageCircle />
            WhatsApp
          </a>
        </Button>
        <p>Precisa de ajuda? Entre em contato</p>
      </div>
    </div>
  );
}
