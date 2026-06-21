import Image from "next/image";
import ScrollAnimations from "./ScrollAnimations";

const whatsappNumber = "5500000000000";
const whatsappMessage =
  "Ola! Quero solicitar um orcamento com a Construarte.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage
)}`;

const services = [
  {
    code: "01",
    label: "Projeto e alicerce",
    title: "Base forte",
    text: "Solo, fundacao e estrutura com ordem desde o primeiro dia.",
  },
  {
    code: "02",
    label: "Hidraulica e eletrica",
    title: "Instalacao segura",
    text: "Sistemas bem passados, previsiveis e prontos para acabamento.",
  },
  {
    code: "03",
    label: "Acabamento completo",
    title: "Pronto para viver",
    text: "Piso, pintura, revestimento e arremates com olhar fino.",
  },
  {
    code: "04",
    label: "Carpintaria e decks",
    title: "Madeira com presenca",
    text: "Decks e carpintaria para criar areas externas marcantes.",
  },
];

const projects = [
  {
    title: "Casa completa",
    category: "Obra completa",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    text: "Da fundacao ao acabamento, com etapas claras.",
  },
  {
    title: "Deck gourmet",
    category: "Decks e carpintaria",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    text: "Area externa mais bonita, resistente e funcional.",
  },
  {
    title: "Reforma interna",
    category: "Reforma e acabamento",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    text: "Instalacoes novas, acabamento melhor e obra organizada.",
  },
];

const faqs = [
  {
    question: "Voces fazem obra completa ou apenas partes do servico?",
    answer:
      "Fazemos obra completa e etapas pontuais, como eletrica, hidraulica, acabamento, carpintaria e decks.",
  },
  {
    question: "Como funciona o orcamento?",
    answer:
      "Entendemos o servico, avaliamos o local e enviamos uma proposta objetiva por etapas.",
  },
  {
    question: "Tambem atendem reformas pequenas?",
    answer:
      "Sim. Atendemos reparos, reformas e melhorias com o mesmo cuidado tecnico.",
  },
  {
    question: "Os servicos de deck incluem madeira e instalacao?",
    answer:
      "Sim. Orientamos a madeira ideal e executamos a instalacao completa.",
  },
];

export default function Home() {
  return (
    <main>
      <ScrollAnimations />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Construarte">
          <Image
            src="/construarte-wordmark.svg"
            alt="CONSTRUARTE"
            width={208}
            height={38}
            priority
          />
        </a>
        <div className="menu">
          <input
            className="menu-toggle"
            id="site-menu"
            type="checkbox"
            aria-label="Abrir menu de navegacao"
          />
          <label className="menu-button" htmlFor="site-menu">
            <span />
            <span />
            <span />
          </label>
          <nav aria-label="Navegacao principal">
            <a href="#servicos">Servicos</a>
            <a href="#metodo">Metodo</a>
            <a href="#projetos">Projetos</a>
            <a href="#faq">FAQ</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <section id="inicio" className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-blueprint" aria-hidden="true" />
        <div className="hero-shell">
          <div className="hero-content">
            <p className="eyebrow">Construarte / Obra sob controle</p>
            <h1>Construir bem muda tudo.</h1>
            <p className="hero-copy">
              Estrutura, instalacoes, acabamento, carpintaria e decks com
              execucao clara do primeiro risco a entrega.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar no WhatsApp
              </a>
              <a className="btn btn-secondary" href="#projetos">
                Ver projetos
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="intro">
        <div>
          <p className="eyebrow">Nao e so executar</p>
          <h2>Uma obra precisa de pulso.</h2>
        </div>
        <p>
          A Construarte organiza a sequencia, protege o acabamento e deixa cada
          decisao mais facil para o cliente.
        </p>
      </section>

      <section id="servicos" className="section section-warm">
        <div className="section-heading">
          <p className="eyebrow">Servicos</p>
          <h2>Tudo que sua obra precisa.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.label}>
              <span>{service.code}</span>
              <p>{service.label}</p>
              <h3>{service.title}</h3>
              <small>{service.text}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="quality-ledger" aria-label="Compromissos Construarte">
        <div>
          <p className="eyebrow">Padrao de entrega</p>
          <h2>O que a Construarte protege na sua obra.</h2>
        </div>
        <div className="ledger-list">
          <article>
            <span>01</span>
            <strong>Clareza de escopo</strong>
            <p>Voce entende o que sera feito, em qual ordem e com qual objetivo.</p>
          </article>
          <article>
            <span>02</span>
            <strong>Sequencia tecnica</strong>
            <p>Cada etapa prepara a proxima, reduzindo retrabalho e desperdicio.</p>
          </article>
          <article>
            <span>03</span>
            <strong>Acabamento preservado</strong>
            <p>Instalacoes, madeira e revestimentos entram no momento certo.</p>
          </article>
        </div>
      </section>

      <section id="metodo" className="process">
        <div className="process-panel">
          <p className="eyebrow">Metodo Construarte</p>
          <h2>Da primeira conversa a entrega, sem perder o fio.</h2>
          <div className="steps">
            <div>
              <strong>01</strong>
              <p>Entendemos sua ideia e o local.</p>
            </div>
            <div>
              <strong>02</strong>
              <p>Montamos escopo e etapas.</p>
            </div>
            <div>
              <strong>03</strong>
              <p>Executamos com acompanhamento.</p>
            </div>
            <div>
              <strong>04</strong>
              <p>Revisamos e entregamos pronto.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="section">
        <div className="section-heading project-heading">
          <div>
            <p className="eyebrow">Projetos executados</p>
            <h2>Obras com leitura clara.</h2>
          </div>
          <p>
            Estrutura aparente, instalacoes discretas e acabamento pensado para
            o uso real do espaco.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 900px) 33vw, (min-width: 620px) 50vw, 100vw"
                />
              </div>
              <div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.text}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <div className="section-heading">
          <p className="eyebrow">Duvidas frequentes</p>
          <h2>Direto ao ponto.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contato" className="contact">
        <div className="contact-copy">
          <p className="eyebrow">Contato</p>
          <h2>Vamos falar da sua obra?</h2>
          <p>
            Mande o tipo de servico, local e prazo. A Construarte retorna com
            orientacao clara.
          </p>
          <a
            className="btn btn-primary"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar pelo WhatsApp agora
          </a>
        </div>
        <form
          className="contact-form"
          action={`mailto:contato@construarte.com.br`}
        >
          <label>
            Nome
            <input name="nome" type="text" placeholder="Seu nome" required />
          </label>
          <label>
            Telefone
            <input
              name="telefone"
              type="tel"
              placeholder="(00) 00000-0000"
              required
            />
          </label>
          <label>
            Tipo de servico
            <select name="servico" defaultValue="">
              <option value="" disabled>
                Selecione uma opcao
              </option>
              <option>Obra completa</option>
              <option>Reforma</option>
              <option>Hidraulica e eletrica</option>
              <option>Carpintaria e deck</option>
            </select>
          </label>
          <label>
            Mensagem
            <textarea
              name="mensagem"
              placeholder="Fale brevemente sobre o projeto"
              rows="4"
            />
          </label>
          <button className="btn btn-dark" type="submit">
            Enviar solicitacao
          </button>
        </form>
      </section>

      <section className="closing-cta" aria-label="Chamada final">
        <p className="eyebrow">Proximo passo</p>
        <h2>Se a obra precisa sair do papel, comece com uma conversa clara.</h2>
        <a
          className="btn btn-primary"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Solicitar orcamento
        </a>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <a className="footer-brand" href="#inicio">
              <Image
                src="/construarte-wordmark.svg"
                alt="CONSTRUARTE"
                width={520}
                height={96}
              />
            </a>
            <p>
              Obras completas, reformas, instalacoes, acabamento, carpintaria e
              decks com execucao organizada.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Navegacao do rodape">
            <a href="#servicos">Servicos</a>
            <a href="#metodo">Metodo</a>
            <a href="#projetos">Projetos</a>
            <a href="#faq">FAQ</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="footer-contact">
            <span>Atendimento</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href="mailto:contato@construarte.com.br">
              contato@construarte.com.br
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Construarte © 2026</span>
          <span>Obra bem planejada. Entrega bem feita.</span>
        </div>
      </footer>
    </main>
  );
}
