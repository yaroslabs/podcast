const VARIANTS = {
  navy: "bg-navy-950/5 text-navy-950 ring-navy-950/10",
  cyan: "bg-cyan/10 text-cyan ring-cyan/20",
  mint: "bg-mint/10 text-[#0f9d58] ring-mint/25",
  lime: "bg-lime/10 text-[#5c7a00] ring-lime/25",
  glass: "bg-white/10 text-white ring-white/20",
};

/**
 * Etiqueta pequeña con icono opcional, usada para fecha, duración,
 * número de episodio, etc.
 */
export default function Badge({ icon: Icon, children, variant = "navy", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${VARIANTS[variant]} ${className}`}
    >
      {Icon ? <Icon className="h-3.5 w-3.5" strokeWidth={2.25} /> : null}
      {children}
    </span>
  );
}
