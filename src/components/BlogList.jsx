import { useState, useMemo } from 'react'
import { ArrowRight, Calendar, Search } from 'lucide-react'
import { CATEGORIES } from '../config/site'

const fmt = d => new Date(d).toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' })

// Lista del blog con filtros. Los artículos ya vienen en el HTML (Google los ve);
// los filtros y la búsqueda funcionan en el navegador.
export default function BlogList({ posts }) {
  const [cat, setCat] = useState('Todas'); const [q, setQ] = useState('')
  const cats = CATEGORIES.filter(c => c === 'Todas' || posts.some(p => p.category === c))
  const list = useMemo(() => posts.filter(p => (cat === 'Todas' || p.category === cat) && (p.title + p.description).toLowerCase().includes(q.toLowerCase())), [cat, q, posts])
  return (<>
    <div className="mx-auto max-w-6xl px-4 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">{cats.map(c => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${cat === c ? 'bg-gold text-navy' : 'bg-white text-navy shadow-sm hover:bg-gold/20'}`}>{c}</button>))}</div>
        <label className="relative block lg:w-72"><span className="sr-only">Buscar</span>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar por tema o norma…" className="input pr-10" />
          <Search size={16} className="absolute right-3 top-3.5 text-gold-dark" /></label></div>
    </div>
    <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
      {list.map(p => (<article key={p.slug} className="card-lift group overflow-hidden rounded-lg bg-white shadow-sm">
        <a href={`/blog/${p.slug}`} className="relative block aspect-[16/8] bg-navy">
          {p.cover ? <img src={p.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /> : <span className="absolute inset-0 flex items-center justify-center font-serif text-3xl text-gold/40">M&M</span>}
          <span className="absolute left-3 top-3 rounded bg-gold px-2 py-1 text-[10px] font-semibold uppercase text-navy">{p.category}</span></a>
        <div className="p-6"><p className="flex items-center gap-1 text-xs text-slate-400"><Calendar size={12} /><time dateTime={p.date}>{fmt(p.date)}</time></p>
          <h2 className="mt-2 text-xl font-semibold transition group-hover:text-gold-dark"><a href={`/blog/${p.slug}`}>{p.title}</a></h2>
          <p className="mt-2 text-sm text-slate-500">{p.description}</p>
          <a href={`/blog/${p.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark">Leer artículo completo <ArrowRight size={14} /></a></div>
      </article>))}
    </div>
    {!list.length && <p className="py-16 text-center text-slate-500">No hay artículos que coincidan con su búsqueda.</p>}
  </>)
}
