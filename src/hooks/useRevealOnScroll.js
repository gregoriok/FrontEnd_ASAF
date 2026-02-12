import { useEffect } from "react";

/**
 * Hook simples para adicionar animação de fade-in ao rolar a página.
 * Usa IntersectionObserver e espera elementos com a classe .fade-section.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-section");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
}

