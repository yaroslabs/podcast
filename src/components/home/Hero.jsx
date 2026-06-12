import { motion } from "framer-motion";
import { ArrowDown, FileText, Headphones, Sparkles } from "lucide-react";
import Container from "../ui/Container";
import GradientBlobs from "../ui/GradientBlobs";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: "easeOut" },
  }),
};

export default function Hero({ episodeCount = 0, documentCount = 0 }) {
  const stats = [
    { value: episodeCount, label: "Episodios disponibles", icon: Headphones },
    { value: documentCount, label: "Documentos de apoyo", icon: FileText },
    { value: "100%", label: "Acceso desde cualquier dispositivo", icon: Sparkles },
  ];

  return (
    <section
      id="inicio"
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 pt-20 pb-14"
    >
      <GradientBlobs />

      <Container className="relative z-10 flex flex-col items-start gap-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="flex max-w-3xl flex-col items-start gap-4"
        >
          <motion.span
            variants={fadeUp}
            className="font-heading text-6xl font-black leading-none tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            Podcast
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Hablemos <span className="text-gradient-brand">Más</span>
          </motion.h1>

          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cyan ring-1 ring-inset ring-white/15"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Biblioteca multimedia corporativa
          </motion.span>

          <motion.p variants={fadeUp} className="max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
            Aprende sobre procedimientos, herramientas, beneficios y conocimientos clave mediante
            cápsulas de audio acompañadas de material de apoyo.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#episodios"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-mint px-7 py-3.5 text-sm font-bold text-navy-950 shadow-premium transition-all duration-300 hover:scale-105 hover:shadow-premium-lg"
            >
              Explorar episodios
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#nosotros"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white ring-1 ring-inset ring-white/20 transition-colors duration-300 hover:bg-white/10"
            >
              Cómo funciona
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="glass-dark flex items-center gap-4 rounded-2xl px-6 py-5 ring-1 ring-inset ring-white/10"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10">
                <Icon className="h-5 w-5 text-mint" strokeWidth={2.25} />
              </span>
              <div className="flex flex-col">
                <span className="font-heading text-2xl font-bold text-white">{value}</span>
                <span className="text-sm text-white/60">{label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </Container>

      <motion.a
        href="#episodios"
        aria-label="Ir a la sección de episodios"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/50 transition-colors hover:text-cyan"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
