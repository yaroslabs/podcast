import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Mic } from "lucide-react";
import Badge from "../ui/Badge";
import AudioPlayer from "./AudioPlayer";
import DocumentList from "./DocumentList";
import PlayCounter from "./PlayCounter";
import { usePlayCount } from "../../hooks/usePlayCount";
import { formatDate, formatDuration } from "../../lib/formatters";
import { formatEpisodeLabel } from "../../lib/episodeUtils";

export default function EpisodeCard({ episode, index = 0 }) {
  const { count, loading, registerPlay } = usePlayCount(episode.slug);
  const [detectedDuration, setDetectedDuration] = useState(null);

  const fecha = formatDate(episode.fecha);
  const duracionLabel = episode.duracion || (detectedDuration ? formatDuration(detectedDuration) : null);
  const isReversed = index % 2 === 1;

  const imageBlock = (
    <div
      className={`relative aspect-square overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 lg:aspect-auto lg:h-full ${
        isReversed ? "lg:order-2" : "lg:order-1"
      }`}
    >
      {episode.portada ? (
        <img
          src={episode.portada}
          alt={episode.titulo}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 lg:object-contain lg:p-8"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent lg:bg-gradient-to-r lg:from-navy-950/0" />
      <div className="absolute left-4 top-4">
        <Badge variant="glass" className="backdrop-blur-md">
          {formatEpisodeLabel(episode.slug)}
        </Badge>
      </div>
    </div>
  );

  const contentBlock = (
    <div className={`flex flex-col gap-5 p-6 sm:p-8 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
      {(fecha || duracionLabel) && (
        <div className="flex flex-wrap items-center gap-2">
          {fecha ? <Badge icon={Calendar}>{fecha}</Badge> : null}
          {duracionLabel ? <Badge icon={Clock}>{duracionLabel}</Badge> : null}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <h3 className="font-heading text-2xl font-bold text-navy-950 sm:text-3xl">{episode.titulo}</h3>
        <p className="text-base leading-relaxed text-navy-950/65">{episode.descripcion}</p>
      </div>

      {episode.audio ? (
        <div className="flex flex-col gap-3">
          <AudioPlayer
            src={episode.audio.url}
            mime={episode.audio.mime}
            title={episode.titulo}
            onPlay={registerPlay}
            onDurationChange={setDetectedDuration}
          />
          <div className="flex justify-start">
            <PlayCounter count={count} loading={loading} />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-2xl border border-dashed border-navy-950/15 bg-navy-950/[0.02] p-4 text-sm font-semibold text-navy-950/45">
          <Mic className="h-5 w-5 shrink-0" strokeWidth={2.25} />
          Audio disponible próximamente
        </div>
      )}

      <DocumentList documentos={episode.documentos} />
    </div>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: Math.min(index, 4) * 0.08, ease: "easeOut" }}
      className={`group grid grid-cols-1 overflow-hidden rounded-3xl border border-navy-950/5 bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover ${
        isReversed ? "lg:grid-cols-[1fr_440px]" : "lg:grid-cols-[440px_1fr]"
      }`}
    >
      {imageBlock}
      {contentBlock}
    </motion.article>
  );
}
