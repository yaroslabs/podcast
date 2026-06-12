/**
 * Formas decorativas con gradiente y blur, usadas como fondo del Hero.
 * Puramente visuales (aria-hidden) y posicionadas en absoluto.
 */
export default function GradientBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] animate-float rounded-full bg-cyan/30 blur-3xl" />
      <div className="absolute right-[-10rem] top-1/4 h-[26rem] w-[26rem] animate-float-slow rounded-full bg-mint/20 blur-3xl" />
      <div className="absolute bottom-[-12rem] left-1/3 h-[32rem] w-[32rem] animate-float rounded-full bg-lime/10 blur-3xl" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-950" />
    </div>
  );
}
