import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Radio, X } from "lucide-react";
import Container from "../ui/Container";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#episodios", label: "Episodios" },
  { href: "#nosotros", label: "Acerca de" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-card" : "bg-transparent"
      }`}
    >
      <Container className="flex h-18 items-center justify-between py-3">
        <a href="#inicio" className="flex items-center gap-2.5 font-heading text-lg font-bold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan via-navy-950 to-navy-900 shadow-premium">
            <Radio className="h-5 w-5 text-white" strokeWidth={2.25} />
          </span>
          <span className={scrolled ? "text-navy-950" : "text-white"}>
            Hablemos <span className="text-gradient-brand">Más</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-cyan ${
                scrolled ? "text-navy-950/80" : "text-white/85"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#episodios"
          className="hidden rounded-full bg-gradient-to-r from-cyan to-mint px-5 py-2.5 text-sm font-bold text-navy-950 shadow-premium transition-transform duration-300 hover:scale-105 hover:shadow-premium-lg md:inline-flex"
        >
          Explorar episodios
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className={`grid h-10 w-10 place-items-center rounded-full ring-1 ring-inset transition-colors md:hidden ${
            scrolled ? "text-navy-950 ring-navy-950/10" : "text-white ring-white/20"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden glass shadow-card md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-navy-950/80 transition-colors hover:bg-navy-950/5 hover:text-navy-950"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#episodios"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-gradient-to-r from-cyan to-mint px-5 py-2.5 text-center text-sm font-bold text-navy-950 shadow-premium"
              >
                Explorar episodios
              </a>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
