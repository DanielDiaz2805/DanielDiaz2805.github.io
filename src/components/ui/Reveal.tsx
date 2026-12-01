"use client";
import { useEffect } from "react";

/**
 * Aparición al hacer scroll: cualquier elemento con [data-reveal] entra con
 * un fundido y un desplazamiento corto la primera vez que se ve.
 * El retraso escalonado se controla con la variable CSS --d (ms).
 * Sin JavaScript o con "reducir movimiento" todo se muestra directamente.
 */
export function Reveal() {
  useEffect(() => {
    const elementos = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      elementos.forEach((el) => el.classList.add("revelado"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("revelado");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    elementos.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
