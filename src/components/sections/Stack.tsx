import { stack } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Monograma corto para cada tecnología: identidad propia, sin logos de terceros */
const sigla = (item: string) => {
  const propias: Record<string, string> = {
    TypeScript: "TS", "JavaScript (ES6+)": "JS", Python: "Py", HTML5: "H5", CSS3: "C3",
    React: "Re", "Next.js": "Nx", Bootstrap: "Bs", "Tailwind CSS": "Tw",
    "Node.js": "No", Flask: "Fl", FastAPI: "Fa", "APIs RESTful": "{}", "Autenticación JWT": "JWT",
    Flutter: "Ft", MongoDB: "Mg", Firebase: "Fb", SQLite: "SQ",
    "Git y GitHub": "Gt", Vercel: "▲", Cloudinary: "Cl", Excel: "Xl",
    "Arquitectura MVC": "MVC", Microservicios: "µS", "Scrum y Kanban": "Ag", "Depuración y documentación": "Dx",
  };
  return propias[item] ?? item.slice(0, 2);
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
              className="tarjeta group relative overflow-hidden rounded-2xl border border-trazo bg-pizarra/40 p-6"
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
                    className="flex items-center gap-2 rounded-lg border border-trazo bg-abismo/70 py-1.5 pl-1.5 pr-3 text-sm text-hielo/90 transition-colors hover:border-cian/50 hover:text-white"
                  >
                    <span aria-hidden className="grid h-6 min-w-6 place-items-center rounded-md bg-gradient-to-br from-trazo to-pizarra px-1 font-mono text-[0.65rem] font-semibold text-cian">
                      {sigla(item)}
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
