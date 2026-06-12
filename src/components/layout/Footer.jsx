import { Radio } from "lucide-react";
import Container from "../ui/Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 py-14">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-30" />
      <Container className="relative z-10 flex flex-col items-center gap-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <a href="#inicio" className="flex items-center gap-2.5 font-heading text-lg font-bold text-white">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan via-navy-950 to-navy-900 shadow-premium">
              <Radio className="h-5 w-5 text-white" strokeWidth={2.25} />
            </span>
            Hablemos <span className="text-gradient-brand">Más</span>
          </a>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Biblioteca multimedia corporativa: cápsulas de audio y material de apoyo para
            nuestro equipo.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <a href="#inicio" className="text-sm font-semibold text-white/70 transition-colors hover:text-cyan">
            Inicio
          </a>
          <a href="#episodios" className="text-sm font-semibold text-white/70 transition-colors hover:text-cyan">
            Episodios
          </a>
          <a href="#nosotros" className="text-sm font-semibold text-white/70 transition-colors hover:text-cyan">
            Cómo funciona
          </a>
        </nav>
      </Container>

      <Container className="relative z-10 mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40 sm:text-left">
        © {year} Hablemos Más — Plataforma interna de uso corporativo.
      </Container>
    </footer>
  );
}
