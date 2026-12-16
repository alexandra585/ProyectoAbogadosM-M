// Animación de aparición sin JavaScript pesado: el contenido SIEMPRE está en el HTML
// (Google lo lee), y un script pequeño en el layout añade la clase "is-visible" al hacer scroll.
export default function Reveal({ children, delay = 0, className = '' }) {
  return <div className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>{children}</div>
}
