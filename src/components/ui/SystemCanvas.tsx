"use client";
import { useEffect, useRef } from "react";

/**
 * "Mapa de sistema" del hero.
 * Capa 1: partículas tenues que se conectan (ambiente).
 * Capa 2: la arquitectura real del sistema de reservas — servicios con nombre
 *   conectados por enlaces por los que viajan "peticiones" (paquetes de luz).
 * El puntero empuja suavemente los servicios cercanos, ilumina sus enlaces
 * y acelera el tráfico. Se pausa fuera de pantalla y respeta
 * prefers-reduced-motion (un único fotograma estático).
 */

type Particula = { x: number; y: number; vx: number; vy: number; r: number };
type Servicio = {
  id: string; etiqueta: string; sub: string;
  // posición relativa (0–1) dentro del área de arquitectura
  rx: number; ry: number;
  x: number; y: number; ox: number; oy: number; vx: number; vy: number;
  acento?: boolean;
};
type Paquete = { e: number; t: number; v: number; inverso: boolean };

const SERVICIOS: Omit<Servicio, "x" | "y" | "ox" | "oy" | "vx" | "vy">[] = [
  { id: "cliente", etiqueta: "Cliente", sub: "web · móvil", rx: 0.08, ry: 0.5 },
  { id: "next", etiqueta: "Next.js", sub: "SSR · UI", rx: 0.36, ry: 0.28 },
  { id: "api", etiqueta: "API REST", sub: "Zod · rutas", rx: 0.42, ry: 0.68, acento: true },
  { id: "jwt", etiqueta: "Auth JWT", sub: "HttpOnly", rx: 0.7, ry: 0.14 },
  { id: "mongo", etiqueta: "MongoDB", sub: "índice único", rx: 0.86, ry: 0.5, acento: true },
  { id: "cdn", etiqueta: "Cloudinary", sub: "imágenes", rx: 0.74, ry: 0.86 },
  { id: "wa", etiqueta: "WhatsApp", sub: "confirmación", rx: 0.16, ry: 0.9 },
];
const ENLACES: [string, string][] = [
  ["cliente", "next"], ["cliente", "api"], ["next", "api"], ["next", "jwt"],
  ["api", "jwt"], ["api", "mongo"], ["jwt", "mongo"], ["api", "cdn"], ["api", "wa"],
];

export function SystemCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, compacto = false;
    let particulas: Particula[] = [];
    const servicios: Servicio[] = SERVICIOS.map((s) => ({ ...s, x: 0, y: 0, ox: 0, oy: 0, vx: 0, vy: 0 }));
    const idx = Object.fromEntries(servicios.map((s, i) => [s.id, i]));
    const enlaces = ENLACES.map(([a, b]) => [idx[a], idx[b]] as const);
    const paquetes: Paquete[] = [];
    const puntero = { x: -9999, y: -9999, activo: false };
    const inicio = performance.now();
    let ultimo = inicio, proximo = 0;

    const fuenteEtiqueta = '600 13px "Unbounded Variable", ui-sans-serif, system-ui, sans-serif';
    const fuenteSub = '400 11px "Instrument Sans Variable", ui-sans-serif, system-ui, sans-serif';

    const crear = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      compacto = w < 640;

      // Área de la arquitectura: centrada verticalmente, con márgenes
      const mx = compacto ? 40 : 90, top = h * 0.2, alto = h * 0.6;
      for (const s of servicios) {
        s.ox = mx + s.rx * (w - mx * 2);
        s.oy = top + s.ry * alto;
        s.x = s.ox; s.y = s.oy; s.vx = 0; s.vy = 0;
      }

      const n = Math.max(18, Math.min(60, Math.round((w * h) / 18000)));
      particulas = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2,
        r: 0.8 + Math.random() * 0.9,
      }));
    };

    const lanzar = () => {
      const e = Math.floor(Math.random() * enlaces.length);
      paquetes.push({ e, t: 0, v: 0.0045 + Math.random() * 0.004, inverso: Math.random() < 0.4 });
    };

    const caja = (s: Servicio) => {
      ctx.font = fuenteEtiqueta;
      const ancho = Math.max(ctx.measureText(s.etiqueta).width, 70) + 28;
      return { ancho, alto: 46 };
    };

    const rect = (x: number, y: number, ww: number, hh: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + ww, y, x + ww, y + hh, r);
      ctx.arcTo(x + ww, y + hh, x, y + hh, r);
      ctx.arcTo(x, y + hh, x, y, r);
      ctx.arcTo(x, y, x + ww, y, r);
      ctx.closePath();
    };

    const dibujar = (t: number) => {
      const dt = Math.min(48, t - ultimo); ultimo = t;
      const k = dt / 16.67;
      const progreso = reducido ? 1 : Math.min(1, (t - inicio) / 1800);
      const ease = 1 - Math.pow(1 - progreso, 3);
      const radio = 190;

      ctx.clearRect(0, 0, w, h);

      // ---------- Capa 1: partículas ambientales ----------
      for (const p of particulas) {
        if (!reducido) {
          p.x += p.vx * k; p.y += p.vy * k;
          if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
        }
      }
      const alcance = 120;
      ctx.lineWidth = 1;
      for (let i = 0; i < particulas.length; i++) {
        const a = particulas[i];
        for (let j = i + 1; j < particulas.length; j++) {
          const b = particulas[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > alcance) continue;
          ctx.strokeStyle = `rgba(120,135,200,${((1 - d / alcance) * 0.12 * ease).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(170,182,225,0.35)";
      for (const p of particulas) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }

      // En pantallas pequeñas la arquitectura queda detrás del texto: solo ambiente
      if (compacto) return;

      // ---------- Física de servicios: resorte hacia su origen + empuje del puntero ----------
      for (const s of servicios) {
        if (!reducido) {
          let fx = (s.ox - s.x) * 0.02, fy = (s.oy - s.y) * 0.02;
          if (puntero.activo) {
            const dx = s.x - puntero.x, dy = s.y - puntero.y, d = Math.hypot(dx, dy);
            if (d < radio && d > 1) { const f = (1 - d / radio) * 0.9; fx += (dx / d) * f; fy += (dy / d) * f; }
          }
          // deriva lenta para que el sistema "respire"
          fx += Math.sin(t / 1400 + s.rx * 9) * 0.015;
          fy += Math.cos(t / 1700 + s.ry * 7) * 0.015;
          s.vx = (s.vx + fx * k) * 0.88; s.vy = (s.vy + fy * k) * 0.88;
          s.x += s.vx * k; s.y += s.vy * k;
        }
      }

      const cercania = (x: number, y: number) =>
        puntero.activo ? Math.max(0, 1 - Math.hypot(x - puntero.x, y - puntero.y) / (radio * 1.3)) : 0;

      // ---------- Enlaces (se "dibujan" durante la entrada) ----------
      enlaces.forEach(([ia, ib], i) => {
        const a = servicios[ia], b = servicios[ib];
        const local = reducido ? 1 : Math.max(0, Math.min(1, (progreso * 1.6) - i * 0.07));
        if (local <= 0) return;
        const c = cercania((a.x + b.x) / 2, (a.y + b.y) / 2);
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(59,227,245,${0.18 + c * 0.55})`);
        grad.addColorStop(1, `rgba(141,123,255,${0.18 + c * 0.55})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1 + c;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x + (b.x - a.x) * local, a.y + (b.y - a.y) * local);
        ctx.stroke();
      });

      // ---------- Paquetes: peticiones viajando entre servicios ----------
      if (!reducido && progreso >= 1) {
        const ritmo = puntero.activo ? 260 : 520;
        if (t > proximo) { lanzar(); proximo = t + ritmo * (0.6 + Math.random() * 0.8); }
        for (let i = paquetes.length - 1; i >= 0; i--) {
          const p = paquetes[i];
          p.t += p.v * k * (puntero.activo ? 1.6 : 1);
          if (p.t >= 1) { paquetes.splice(i, 1); continue; }
          const [ia, ib] = enlaces[p.e];
          const a = servicios[p.inverso ? ib : ia], b = servicios[p.inverso ? ia : ib];
          const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
          const alfa = Math.sin(p.t * Math.PI);
          const halo = ctx.createRadialGradient(x, y, 0, x, y, 12);
          halo.addColorStop(0, `rgba(59,227,245,${0.55 * alfa})`);
          halo.addColorStop(1, "rgba(59,227,245,0)");
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `rgba(233,238,251,${alfa})`;
          ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
        }
      }

      // ---------- Servicios ----------
      servicios.forEach((s, i) => {
        const local = reducido ? 1 : Math.max(0, Math.min(1, (progreso * 1.8) - i * 0.1));
        if (local <= 0) return;
        const c = cercania(s.x, s.y);
        const { ancho, alto } = caja(s);
        const x = s.x - ancho / 2, y = s.y - alto / 2;
        ctx.globalAlpha = local;

        if (c > 0 || s.acento) {
          ctx.shadowColor = s.acento ? "rgba(59,227,245,0.35)" : "rgba(141,123,255,0.35)";
          ctx.shadowBlur = 18 + c * 22;
        }
        rect(x, y, ancho, alto, 12);
        ctx.fillStyle = "rgba(10,15,32,0.92)";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 1;
        ctx.strokeStyle = c > 0.05
          ? `rgba(59,227,245,${0.35 + c * 0.6})`
          : s.acento ? "rgba(59,227,245,0.45)" : "rgba(60,74,128,0.9)";
        ctx.stroke();

        // indicador de salud del servicio
        ctx.fillStyle = s.acento ? "#3BE3F5" : "#8D7BFF";
        ctx.beginPath(); ctx.arc(x + 14, y + 17, 3, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "#E9EEFB";
        ctx.font = fuenteEtiqueta;
        ctx.textBaseline = "middle";
        ctx.fillText(s.etiqueta, x + 24, y + 17.5);
        ctx.fillStyle = "rgba(154,166,199,0.9)";
        ctx.font = fuenteSub;
        ctx.fillText(s.sub, x + 14, y + 33);
        ctx.globalAlpha = 1;
      });
    };

    const bucle = (t: number) => {
      if (visible && !document.hidden) dibujar(t);
      else ultimo = t;
      raf = requestAnimationFrame(bucle);
    };

    const mover = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      puntero.x = e.clientX - r.left; puntero.y = e.clientY - r.top;
      puntero.activo = puntero.x >= 0 && puntero.y >= 0 && puntero.x <= r.width && puntero.y <= r.height;
    };
    const salir = () => { puntero.activo = false; };

    crear();
    const ro = new ResizeObserver(() => { crear(); if (reducido) dibujar(performance.now()); });
    ro.observe(canvas);
    // Redibuja cuando cargan las fuentes para que las etiquetas usen la tipografía correcta
    document.fonts?.ready.then(() => { if (reducido) dibujar(performance.now()); });

    if (reducido) {
      dibujar(performance.now());
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    window.addEventListener("pointermove", mover, { passive: true });
    window.addEventListener("pointerleave", salir);
    raf = requestAnimationFrame(bucle);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerleave", salir);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
