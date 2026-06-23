import Image from "next/image";
import FloatingActions from "./FloatingActions";
import ScrollAnimations from "./ScrollAnimations";
import SiteHeader from "./SiteHeader";

const whatsappNumber = "5513996129950";
const whatsappMessage =
  "Ola! Quero solicitar um orcamento com a Construarte.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage
)}`;

const services = [
  {
    label: "Construcoes e reformas",
    title: "Do jeito certo",
    text: "Execucao convencional ou com sistemas alternativos, conforme o projeto.",
  },
  {
    label: "Materiais diferenciais",
    title: "Cliente bem orientado",
    text: "Ecoblocos, EPS, Blocock e madeira plastica entram por escolha, prazo e orcamento.",
  },
  {
    label: "Instalacoes e acabamento",
    title: "Tudo bem passado",
    text: "Hidraulica, eletrica, revestimentos e arremates na ordem certa.",
  },
  {
    label: "Decks sustentaveis",
    title: "Madeira plastica",
    text: "Decks com perfil plastico ou madeira plastica reciclada, com visual de madeira.",
  },
];

const projects = [
  {
    title: "Casa completa",
    category: "Construcao completa",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80",
    ],
    text: "Alvenaria, estrutura, instalacoes e acabamento com planejamento.",
  },
  {
    title: "Deck sustentavel",
    category: "Madeira plastica",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    ],
    text: "Area externa com visual de madeira e material reciclado.",
  },
  {
    title: "Reforma interna",
    category: "Reforma e acabamento",
    images: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    ],
    text: "Instalacoes novas, acabamento melhor e obra organizada.",
  },
];

const faqs = [
  {
    question: "Voces fazem construcoes e reformas?",
    answer:
      "Sim. Trabalhamos com sistemas convencionais e tambem com alternativas como ecoblocos, EPS, Blocock e decks em madeira plastica.",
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
    question: "Voces trabalham com madeira plastica?",
    answer:
      "Sim. Executamos decks com perfil plastico ou madeira plastica, uma alternativa reciclada com visual de madeira.",
  },
  {
    question: "A obra fica mais sustentavel?",
    answer:
      "Pode ficar mais racional. A Construarte orienta as opcoes e o cliente decide conforme prazo, investimento e viabilidade.",
  },
];

export default function Home() {
  return (
    <main>
      <ScrollAnimations />
      <SiteHeader whatsappUrl={whatsappUrl} />
      <FloatingActions whatsappUrl={whatsappUrl} />

      <section id="inicio" className="hero">
        <div className="hero-slideshow" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-blueprint" aria-hidden="true" />
        <div className="hero-shell">
          <div className="hero-content">
            <p className="eyebrow">Construarte / Construcoes e reformas</p>
            <h1>Obra sem dor de cabeça.</h1>
            <p className="hero-copy">
              Construcoes e reformas com orientacao tecnica, prazo e orcamento
              claros. Do convencional aos sistemas como ecoblocos, EPS, Blocock
              e madeira plastica.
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
          <p className="eyebrow">Nao e execucao comum</p>
          <h2>Construcoes e reformas pedem criterio.</h2>
        </div>
        <p>
          A Construarte executa obras novas e reformas com tecnica, acabamento
          e abertura para materiais mais eficientes conforme prazo, orcamento,
          viabilidade e escolha do cliente.
        </p>
      </section>

      <section id="servicos" className="section section-warm">
        <div className="section-heading">
          <p className="eyebrow">Servicos</p>
          <h2>Construcao e reforma com criterio.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.label}>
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
          <h2>O que a Construarte protege em cada etapa.</h2>
        </div>
        <div className="ledger-list">
          <article>
            <span>01</span>
            <strong>Material bem aplicado</strong>
            <p>Convencional ou alternativo, cada sistema precisa da execucao certa.</p>
          </article>
          <article>
            <span>02</span>
            <strong>Sequencia tecnica</strong>
            <p>Cada etapa prepara a proxima, reduzindo retrabalho, sobras e perdas.</p>
          </article>
          <article>
            <span>03</span>
            <strong>Acabamento preservado</strong>
            <p>Instalacoes, vedacoes e revestimentos entram no momento certo.</p>
          </article>
        </div>
      </section>

      <section id="metodo" className="process">
        <div className="process-panel">
          <p className="eyebrow">Metodo Construarte</p>
          <h2>Metodo para obra limpa e bem acabada.</h2>
          <div className="steps">
            <div>
              <strong>01</strong>
              <p>Entendemos o projeto, o local e as opcoes de sistema.</p>
            </div>
            <div>
              <strong>02</strong>
              <p>Definimos materiais, etapas e ordem de execucao.</p>
            </div>
            <div>
              <strong>03</strong>
              <p>Executamos com acompanhamento tecnico.</p>
            </div>
            <div>
              <strong>04</strong>
              <p>Revisamos acabamento, detalhes e entrega.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="section">
        <div className="section-heading project-heading">
          <div>
            <p className="eyebrow">Projetos executados</p>
            <h2>Projetos com solucao e criterio.</h2>
          </div>
          <p>
            Alvenaria convencional, ecoblocos, EPS, madeira plastica e
            acabamentos entram conforme prazo, investimento, viabilidade e
            decisao do cliente.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project, projectIndex) => (
            <article className="project-card" key={project.title}>
              <div className="project-image" aria-label={project.title}>
                {project.images.map((image, index) => (
                  <span
                    className="project-photo"
                    aria-hidden="true"
                    style={{
                      "--slide-image": `url("${image}")`,
                      "--slide-delay": `${index * 5 - projectIndex * 1.65}s`,
                    }}
                    key={image}
                  />
                ))}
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

      <section id="sobre" className="about-section">
        <div className="about-copy">
          <p className="eyebrow">Sobre a Construarte</p>
          <h2>Execucao convencional com abertura para inovar.</h2>
          <p>
            A Construarte une execução organizada, orientação clara e boas
            escolhas para cada construção ou reforma.
          </p>
        </div>
        <div className="about-list">
          <article>
            <span>01</span>
            <strong>Construcao e reforma</strong>
            <p>Base, estrutura, instalacoes, revestimentos e acabamento.</p>
          </article>
          <article>
            <span>02</span>
            <strong>Materiais diferenciais</strong>
            <p>Alternativas mais leves, recicladas ou de menor desperdicio.</p>
          </article>
          <article>
            <span>03</span>
            <strong>Escolha orientada</strong>
            <p>Decisao alinhada a prazo, orcamento, viabilidade e cliente.</p>
          </article>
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
          <h2>Vamos pensar a melhor solucao?</h2>
          <p>
            Conte se e construcao, reforma ou etapa pontual. A Construarte
            retorna com uma orientacao direta sobre materiais, etapas e caminho
            de execucao.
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
              <option>Ecoblocos, EPS ou Blocock</option>
              <option>Decks de madeira plastica</option>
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
        <h2>Se sua construcao ou reforma pede uma solucao melhor, comece certo.</h2>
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
              Construcoes, reformas, sistemas convencionais, ecoblocos, EPS,
              madeira plastica e acabamento com execucao organizada.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Navegacao do rodape">
            <a href="#servicos">Servicos</a>
            <a href="#metodo">Metodo</a>
            <a href="#projetos">Projetos</a>
            <a href="#sobre">Sobre</a>
            <a href="#faq">FAQ</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="footer-contact">
            <span>Atendimento</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              +55 13 99612-9950
            </a>
            <a href="mailto:contato@construarte.com.br">
              contato@construarte.com.br
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Construarte © 2026</span>
          <span>Construcao bem planejada. Reforma bem executada.</span>
        </div>
      </footer>
    </main>
  );
}
