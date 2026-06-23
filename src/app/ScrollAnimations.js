"use client";

import { useEffect } from "react";

const animatedSelectors = [
  ".intro",
  ".section-heading",
  ".service-card",
  ".quality-ledger",
  ".ledger-list article",
  ".process-panel",
  ".project-card",
  ".about-copy",
  ".about-list article",
  ".faq-list details",
  ".contact-copy",
  ".contact-form",
  ".closing-cta",
  ".site-footer",
];

export default function ScrollAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll(animatedSelectors.join(","));

    elements.forEach((element, index) => {
      element.classList.add("reveal-target");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
