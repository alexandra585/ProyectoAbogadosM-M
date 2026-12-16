import { useState } from 'react'
import { Menu, X, Siren } from 'lucide-react'
import { NAV } from '../config/site'

export function Logo() {
  return (<a href="/" className="flex items-center gap-3">
    <img src="/logo-192.png" alt="Logo Abogados & Asociados Magallanes" width="40" height="40" className="h-10 w-10 rounded object-cover" />
    <span className="leading-tight"><span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-300">Abogados &amp; Asociados</span>
      <span className="block font-serif text-xl font-bold text-gold">Magallanes</span></span>
  </a>)
}

const isActive = (to, current) => (to === '/' ? current === '/' : current === to || current.startsWith(to + '/'))

// Se hidrata en el navegador (client:load) solo para abrir/cerrar el menú móvil.
export default function Header({ current = '/' }) {
  const [open, setOpen] = useState(false)
  return (<header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
      <Logo />
      <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
        {NAV.map(n => (<a key={n.to} href={n.to} aria-current={isActive(n.to, current) ? 'page' : undefined}
          className={`border-b-2 py-1 text-sm font-medium transition-colors hover:text-gold ${isActive(n.to, current) ? 'border-gold text-gold' : 'border-transparent text-white'}`}>{n.label}</a>))}
      </nav>
      <a href="/contacto" className="btn-gold hidden !px-4 !py-2 md:inline-flex"><Siren size={16} /> Consulta Urgente</a>
      <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menú" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && (<nav className="space-y-1 border-t border-white/10 bg-navy px-4 py-4 md:hidden">
      {NAV.map(n => (<a key={n.to} href={n.to} className="block rounded px-3 py-2 text-white hover:bg-white/5 hover:text-gold">{n.label}</a>))}
      <a href="/contacto" className="btn-gold mt-2 w-full">Consulta Urgente</a>
    </nav>)}
  </header>)
}
