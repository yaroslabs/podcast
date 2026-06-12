import { motion } from "framer-motion";
import { Headphones } from "lucide-react";
import { formatPlays } from "../../lib/formatters";

/**
 * Indicador visual de reproducciones, p. ej. "🎧 125 reproducciones".
 * El número hace un pequeño "pop" cada vez que cambia.
 */
export default function PlayCounter({ count, loading }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-navy-950/5 px-4 py-2 text-sm font-semibold text-navy-950/70 ring-1 ring-inset ring-navy-950/5">
      <Headphones className="h-4 w-4 text-cyan" strokeWidth={2.25} />
      <motion.span
        key={count}
        initial={{ scale: 1.35, color: "#8FBE01" }}
        animate={{ scale: 1, color: "#041F5C" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="tabular-nums font-bold"
      >
        {loading ? "—" : formatPlays(count)}
      </motion.span>
      <span className="text-navy-950/45">{count === 1 ? "reproducción" : "reproducciones"}</span>
    </div>
  );
}
