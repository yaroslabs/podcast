import { motion } from "framer-motion";
import { Download, Headphones, RadioTower, Smartphone } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const FEATURES = [
  {
    icon: Headphones,
    title: "Aprende escuchando",
    description:
      "Cápsulas de audio breves y conducidas de forma profesional sobre procedimientos, herramientas y beneficios.",
  },
  {
    icon: Download,
    title: "Material de apoyo",
    description: "Cada episodio incluye documentos descargables en PDF para profundizar o consultar después.",
  },
  {
    icon: Smartphone,
    title: "Donde quieras, cuando quieras",
    description: "Accede desde tu computador, tablet o teléfono, en la oficina, en terreno o en movimiento.",
  },
  {
    icon: RadioTower,
    title: "Contenido en constante crecimiento",
    description: "Nuevos episodios y documentos se incorporan periódicamente a la biblioteca corporativa.",
  },
];

export default function Highlights() {
  return (
    <section id="nosotros" className="relative bg-white py-12 sm:py-16">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          compact
          eyebrow="Cómo funciona"
          title="Una biblioteca pensada para tu desarrollo"
          description="Hablemos Más reúne en un solo lugar cápsulas de audio y los documentos que las acompañan, para que todo el equipo acceda a información clave de forma simple."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              className="group flex flex-col gap-2.5 rounded-2xl border border-navy-950/5 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan/15 to-mint/15 text-navy-950 transition-colors duration-300 group-hover:from-cyan group-hover:to-mint group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <h3 className="font-heading text-base font-bold text-navy-950">{title}</h3>
              <p className="text-sm leading-relaxed text-navy-950/65">{description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
