import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { formatDuration } from "../../lib/formatters";

/**
 * Reproductor de audio con controles propios (sin la UI nativa del navegador).
 *
 * - `onPlay` se invoca cada vez que el usuario presiona reproducir; se usa
 *   para incrementar el contador de reproducciones (ver `usePlayCount`).
 * - `onDurationChange` reporta la duración real del audio una vez cargada,
 *   para mostrarla como insignia en la tarjeta del episodio.
 */
export default function AudioPlayer({ src, mime, title, onPlay, onDurationChange }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
        onDurationChange?.(audio.duration);
      }
    };
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [onDurationChange]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
      onPlay?.();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleSeek = (event) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const value = Number(event.target.value);
    audio.currentTime = value;
    setCurrentTime(value);
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex items-center gap-4 rounded-2xl bg-navy-950/[0.03] p-4 ring-1 ring-inset ring-navy-950/5">
      <audio ref={audioRef} preload="metadata">
        <source src={src} type={mime} />
      </audio>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pausar ${title}` : `Reproducir ${title}`}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-cyan to-navy-950 text-white shadow-premium transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        {isPlaying ? (
          <Pause className="h-5 w-5" strokeWidth={2.25} />
        ) : (
          <Play className="h-5 w-5 translate-x-px" strokeWidth={2.25} />
        )}
      </button>

      <div className="flex flex-1 flex-col gap-1.5">
        <input
          type="range"
          className="audio-range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={handleSeek}
          style={{ "--progress": `${progress}%` }}
          aria-label="Progreso del audio"
        />
        <div className="flex justify-between text-xs font-semibold tabular-nums text-navy-950/45">
          <span>{formatDuration(currentTime)}</span>
          <span>{formatDuration(duration)}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Activar sonido" : "Silenciar"}
        className="hidden h-10 w-10 shrink-0 place-items-center rounded-full text-navy-950/40 transition-colors hover:bg-navy-950/5 hover:text-navy-950 sm:grid"
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
