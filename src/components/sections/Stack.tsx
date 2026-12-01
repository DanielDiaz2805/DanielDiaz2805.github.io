import { stack } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Boxes, Bug, FileSpreadsheet, Layers, Network, SquareKanban, type LucideIcon } from "lucide-react";
import {
  siBootstrap, siCloudinary, siDocker, siN8n, siCss, siFastapi, siFirebase, siFlask, siFlutter, siGithub, siHtml5,
  siJavascript, siJsonwebtokens, siMongodb, siNextdotjs, siNodedotjs, siPython, siReact, siSqlite,
  siTailwindcss, siTypescript, siVercel, type SimpleIcon,
} from "simple-icons";

/**
 * Ícono de cada tecnología: logos de marca en un solo color (Simple Icons, CC0)
 * y, para los conceptos sin logo, íconos de línea (Lucide). Se tiñen con
 * currentColor: gris en reposo y cian al pasar el puntero, para no romper la paleta.
 */
const marcas: Record<string, SimpleIcon> = {
  TypeScript: siTypescript, "JavaScript (ES6+)": siJavascript, Python: siPython, HTML5: siHtml5, CSS3: siCss,
  React: siReact, "Next.js": siNextdotjs, Bootstrap: siBootstrap, "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs, Flask: siFlask, FastAPI: siFastapi, "Autenticación JWT": siJsonwebtokens,
  Flutter: siFlutter, MongoDB: siMongodb, Firebase: siFirebase, SQLite: siSqlite,
  "Git y GitHub": siGithub, Docker: siDocker, n8n: siN8n, Vercel: siVercel, Cloudinary: siCloudinary,
};
const conceptos: Record<string, LucideIcon> = {
  "APIs RESTful": Network, Excel: FileSpreadsheet, "Arquitectura MVC": Layers,
  Microservicios: Boxes, "Scrum y Kanban": SquareKanban, "Depuración y documentación": Bug,
};

function IconoTec({ item }: { item: string }) {
  const marca = marcas[item];
  if (marca) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
        <path d={marca.path} />
      </svg>
    );
  }
  const Concepto = conceptos[item] ?? Layers;
  return <Concepto size={17} strokeWidth={1.75} aria-hidden />;
}

/** Ancho de cada tarjeta en la cuadrícula: las filas cierran sin huecos */
const anchos: Record<string, string> = {
  "Bases de datos": "lg:col-span-2",
  "Herramientas y prácticas": "sm:col-span-2 lg:col-span-3",
};

const acentos = ["from-cian/25", "from-violeta/25", "from-sky-400/25", "from-cian/25", "from-violeta/25", "from-sky-400/25"];

export function Stack() {
  return (
    <section id="stack" aria-labelledby="t-stack" className="seccion relative z-10 border-t border-trazo/50">
      <div className="contenedor">
        <SectionHeading indice="02" etiqueta="Herramientas"
          id="t-stack"
          titulo="Stack tecnológico"
          intro="Agrupado por la capa del sistema en la que trabaja cada herramienta."
          provisional={stack.provisional}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.categorias.map((c, ci) => (
            <div
              key={c.nombre}
              data-reveal
              style={{ ["--d" as string]: `${ci * 70}ms` }}
              className={`tarjeta group relative overflow-hidden rounded-2xl border border-trazo bg-pizarra/40 p-6 ${anchos[c.nombre] ?? ""}`}
            >
              <div aria-hidden className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${acentos[ci % acentos.length]} to-transparent opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="relative flex items-center justify-between">
                <h3 className="font-display text-base font-medium text-hielo">{c.nombre}</h3>
                <span className="font-mono text-xs text-niebla/70">{String(c.items.length).padStart(2, "0")}</span>
              </div>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {c.items.map((item) => (
                  <li
                    key={item}
                    className="group/chip flex items-center gap-2.5 rounded-lg border border-trazo bg-abismo/70 py-1.5 pl-2 pr-3 text-sm text-hielo/90 transition-colors hover:border-cian/50 hover:text-white"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center text-niebla transition-[color,transform] duration-300 group-hover/chip:scale-110 group-hover/chip:text-cian">
                      <IconoTec item={item} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
