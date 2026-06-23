"use client";

import { useEffect, useState } from "react";

export default function FloatingActions({ whatsappUrl }) {
  const [mode, setMode] = useState("hidden");

  useEffect(() => {
    let frameId = 0;

    function updateMode() {
      const hero = document.getElementById("inicio");
      const contact = document.getElementById("contato");
      const scrollY = window.scrollY;
      const heroTrigger = hero
        ? Math.min(hero.offsetHeight * 0.5, 420)
        : 280;
      const contactTop = contact?.getBoundingClientRect().top ?? Infinity;

      if (contactTop <= window.innerHeight * 0.82) {
        setMode("top");
      } else if (scrollY > heroTrigger) {
        setMode("whatsapp");
      } else {
        setMode("hidden");
      }
    }

    function handleScroll() {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateMode);
    }

    updateMode();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="floating-actions" aria-live="polite">
      <a
        className={`floating-action floating-action-whatsapp ${
          mode === "whatsapp" ? "is-active" : ""
        }`}
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar a Construarte no WhatsApp"
        tabIndex={mode === "whatsapp" ? 0 : -1}
      >
        <svg aria-hidden="true" viewBox="0 0 32 32" focusable="false">
          <path d="M26.58 5.36A14.85 14.85 0 0 0 16.04 1C7.83 1 1.15 7.68 1.15 15.89c0 2.62.69 5.19 2 7.44L1 31.18l8.04-2.11a14.88 14.88 0 0 0 7 1.78h.01c8.21 0 14.89-6.68 14.89-14.89a14.8 14.8 0 0 0-4.36-10.6ZM16.05 28.34h-.01c-2.24 0-4.43-.6-6.35-1.73l-.46-.27-4.77 1.25 1.27-4.65-.3-.48a12.36 12.36 0 0 1-1.9-6.57C3.53 9 9.14 3.39 16.05 3.39a12.44 12.44 0 0 1 8.85 3.67 12.43 12.43 0 0 1 3.66 8.9c0 6.9-5.61 12.38-12.51 12.38Zm6.86-9.29c-.38-.19-2.23-1.1-2.58-1.23-.35-.13-.6-.19-.86.19-.25.38-.98 1.23-1.21 1.49-.22.25-.44.29-.82.1-.38-.19-1.59-.59-3.03-1.87-1.12-1-1.88-2.24-2.1-2.62-.22-.38-.02-.58.17-.77.17-.17.38-.44.57-.67.19-.22.25-.38.38-.63.13-.25.06-.48-.03-.67-.1-.19-.86-2.08-1.18-2.85-.31-.75-.63-.65-.86-.66l-.73-.01c-.25 0-.67.1-1.02.48-.35.38-1.34 1.31-1.34 3.2s1.37 3.71 1.56 3.97c.19.25 2.7 4.12 6.53 5.78.91.39 1.62.63 2.18.8.92.29 1.75.25 2.41.15.74-.11 2.23-.91 2.55-1.79.32-.88.32-1.63.22-1.79-.09-.16-.34-.25-.72-.44Z" />
        </svg>
      </a>
      <button
        className={`floating-action floating-action-top ${
          mode === "top" ? "is-active" : ""
        }`}
        type="button"
        aria-label="Voltar ao topo da pagina"
        tabIndex={mode === "top" ? 0 : -1}
        onClick={scrollToTop}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
          <path d="M12 4.25 4.75 11.5l1.55 1.55 4.6-4.6v11.3h2.2V8.45l4.6 4.6 1.55-1.55L12 4.25Z" />
        </svg>
      </button>
    </div>
  );
}
