/**
 * Contenedor centrado con ancho máximo y padding horizontal responsive.
 * Se reutiliza en todas las secciones para mantener una alineación consistente.
 */
export default function Container({ as: Component = "div", className = "", children }) {
  return (
    <Component className={`mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Component>
  );
}
