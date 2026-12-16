import { CheckCircle2, Phone, MessageSquare, ArrowRight, ChevronRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { SERVICES, SITE } from '../config/site'

export default function ServiceDetail({ slug, content, posts = [] }) {
  const s = SERVICES.find(x => x.slug === slug)
  const others = SERVICES.filter(x => x.slug !== slug)
  return (<>
    <section className="bg-navy py-16 text-white"><div className="mx-auto max-w-6xl px-4">
      <nav aria-label="Ruta" className="flex items-center gap-1 text-xs text-slate-400"><a href="/" className="hover:text-gold">Inicio</a><ChevronRight size={12} /><a href="/especialidades" className="hover:text-gold">Especialidades</a><ChevronRight size={12} /><span className="text-gold">{s.title}</span></nav>
      <div className="mt-6 flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded bg-gold/15 text-gold"><s.icon size={28} /></span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold">{s.badge}</span></div>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold !text-white md:text-5xl">{content.seoTitle.split(' – ')[0]}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">{s.text}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={`tel:+${SITE.phoneRaw}`} className="btn-gold"><Phone size={16} /> Llamar al {SITE.phone}</a>
        <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost"><MessageSquare size={16} /> Consultar por WhatsApp</a></div>
    </div></section>

    <section className="bg-white py-16"><div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        {content.intro.map((p, i) => <p key={i} className="mb-4 text-lg leading-relaxed text-slate-600">{p}</p>)}
        <h2 className="mt-10 text-2xl font-semibold">¿En qué le ayudamos?</h2>
        <ul className="mt-4 space-y-3">{s.items.map(it => <li key={it} className="flex gap-3 text-slate-600"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold-dark" />{it}</li>)}</ul>
        <h2 className="mt-12 text-2xl font-semibold">Preguntas frecuentes</h2>
        <div className="mt-4 space-y-3">{content.faqs.map(f => (<details key={f.q} className="group rounded-lg bg-gray-50 p-5">
          <summary className="cursor-pointer list-none font-semibold text-navy marker:hidden">{f.q}</summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p></details>))}</div>
        {posts.length > 0 && (<><h2 className="mt-12 text-2xl font-semibold">Artículos relacionados</h2>
          <ul className="mt-4 space-y-2">{posts.map(p => <li key={p.slug}><a href={`/blog/${p.slug}`} className="inline-flex items-center gap-2 font-semibold text-gold-dark hover:underline">{p.title} <ArrowRight size={14} /></a></li>)}</ul></>)}
      </div>
      <aside className="space-y-6">
        <Reveal><div className="rounded-lg border-t-4 border-gold bg-gray-50 p-6">
          <h2 className="text-xl font-semibold">Consulta inicial</h2>
          <p className="mt-2 text-sm text-slate-500">Cuéntenos su caso y le indicaremos los pasos a seguir.</p>
          <a href="/contacto" className="btn-gold mt-4 w-full">Enviar consulta <ArrowRight size={16} /></a>
          <p className="mt-4 text-xs text-slate-500">{SITE.offices[0].address}<br />{SITE.offices[0].hours}</p></div></Reveal>
        <div className="rounded-lg bg-navy p-6"><h2 className="text-lg !text-white">Otras especialidades</h2>
          <ul className="mt-3 space-y-2 text-sm">{others.map(o => <li key={o.slug}><a href={`/especialidades/${o.slug}`} className="text-slate-300 hover:text-gold">{o.title}</a></li>)}</ul></div>
      </aside>
    </div></section>
  </>)
}
