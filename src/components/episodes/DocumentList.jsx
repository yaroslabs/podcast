import { Download, FileText } from "lucide-react";

/**
 * Lista de documentos PDF descargables asociados a un episodio.
 * `documentos` proviene del escaneo automático de `public/episodios/<slug>/`.
 */
export default function DocumentList({ documentos }) {
  if (!documentos?.length) return null;

  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-navy-950/40">Material de apoyo</span>
      <ul className="flex flex-col gap-2">
        {documentos.map((doc) => (
          <li key={doc.url}>
            <a
              href={doc.url}
              download={doc.nombre}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-navy-950/8 bg-navy-950/[0.02] px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/30 hover:bg-cyan/5 hover:shadow-card"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-cyan ring-1 ring-inset ring-navy-950/5 transition-colors duration-300 group-hover:bg-cyan group-hover:text-white">
                <FileText className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <span className="flex-1 truncate text-sm font-semibold text-navy-950/85">{doc.nombre}</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-navy-950/35 transition-colors duration-300 group-hover:text-cyan">
                PDF
                <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
