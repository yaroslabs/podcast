import { motion } from "framer-motion";

/**
 * Encabezado de sección reutilizable: texto pequeño ("eyebrow"), título y
 * descripción opcional, con animación de entrada al hacer scroll.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  compact = false,
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex max-w-2xl flex-col ${compact ? "gap-2" : "gap-4"} ${alignment}`}
    >
      {eyebrow ? (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] ring-1 ring-inset ${
            light ? "bg-white/10 text-cyan ring-white/15" : "bg-cyan/10 text-cyan ring-cyan/20"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`font-heading font-bold leading-tight tracking-tight ${
          compact ? "text-2xl sm:text-3xl lg:text-4xl" : "text-3xl sm:text-4xl lg:text-5xl"
        } ${light ? "text-white" : "text-navy-950"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`leading-relaxed ${compact ? "text-sm sm:text-base" : "text-base sm:text-lg"} ${
            light ? "text-white/70" : "text-navy-950/65"
          }`}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
