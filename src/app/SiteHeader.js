"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const menuLinks = [
  { href: "#servicos", label: "Servicos" },
  { href: "#metodo", label: "Metodo" },
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
];

export default function SiteHeader({ whatsappUrl }) {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <a
        className="brand"
        href="#inicio"
        aria-label="Construarte"
        onClick={() => setIsOpen(false)}
      >
        <Image
          src="/construarte-wordmark.svg"
          alt="CONSTRUARTE"
          width={208}
          height={38}
          priority
        />
      </a>
      <div className={`menu ${isOpen ? "is-open" : ""}`}>
        <button
          className="menu-button"
          type="button"
          aria-label={isOpen ? "Fechar menu de navegacao" : "Abrir menu de navegacao"}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="site-navigation" aria-label="Navegacao principal">
          {menuLinks.map((link) => (
            <a href={link.href} key={link.href} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            className="menu-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
