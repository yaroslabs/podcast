/**
 * Extrae el número de capítulo desde el slug de la carpeta
 * (p. ej. "capitulo-2-manual-beneficios" -> 2). Devuelve null si no
 * encuentra un patrón "capitulo-N".
 */
export function getEpisodeNumber(slug) {
  const match = slug.match(/capitulo-(\d+)/i);
  return match ? Number(match[1]) : null;
}

/**
 * Formatea el número de episodio para mostrarlo en una insignia,
 * p. ej. 2 -> "Episodio 02".
 */
export function formatEpisodeLabel(slug) {
  const number = getEpisodeNumber(slug);
  if (number === null) return "Episodio";
  return `Episodio ${String(number).padStart(2, "0")}`;
}
