/**
 * Formatea una fecha "YYYY-MM-DD" a un formato legible en español,
 * p. ej. "1 de septiembre de 2025".
 */
export function formatDate(isoDate) {
  if (!isoDate) return null;
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;

  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Formatea segundos a "m:ss" o "h:mm:ss" para mostrar la duración del audio.
 */
export function formatDuration(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  const paddedSeconds = String(seconds).padStart(2, "0");

  if (hours > 0) {
    const paddedMinutes = String(minutes).padStart(2, "0");
    return `${hours}:${paddedMinutes}:${paddedSeconds}`;
  }

  return `${minutes}:${paddedSeconds}`;
}

/**
 * Formatea un número de reproducciones de forma compacta (1.2k, 8.4M, etc.).
 */
export function formatPlays(count) {
  if (!Number.isFinite(count)) return "0";
  return new Intl.NumberFormat("es-CL", { notation: "compact" }).format(count);
}
