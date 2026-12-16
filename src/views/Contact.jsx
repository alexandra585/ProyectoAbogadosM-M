import { MapPin, Clock, Navigation, Phone, Mail, ExternalLink, ShieldCheck } from 'lucide-react'
import Reveal from '../components/Reveal'
import { SITE } from '../config/site'

export default function Contact({ form }) {
  return (<>
    <section className="bg-navy py-16 text-center text-white"><div className="mx-auto max-w-3xl px-4">
      <h1 className="text-4xl font-semibold !text-white md:text-5xl">Atención Directa y <em className="text-gold">Confidencial</em></h1>
      <p className="mt-4 text-slate-300">Absoluta reserva, rigor técnico y presencia inmediata en nuestras sedes de Lima Metropolitana y tribunales judiciales.</p></div></section>

    <section className="bg-gray-50 py-16"><div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-2">
      <Reveal><div className="rounded-lg border-t-4 border-gold bg-white p-6 shadow-lg md:p-8">
        <span className="rounded bg-gold/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-dark">Protocolo de privacidad estricto</span>
        <h2 className="mt-3 text-2xl font-semibold">Envíenos los detalles de su caso</h2>
        <p className="mt-1 text-sm text-slate-500">Toda consulta queda protegida bajo el secreto profesional y absoluta confidencialidad procesal.</p>
        {form}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded bg-navy p-4 text-white sm:flex-row sm:items-center">
          <div className="flex items-center gap-3"><ShieldCheck className="text-gold" /><div><p className="text-xs font-semibold uppercase text-gold">Urgencias penales & flagrancias</p><p className="text-xs text-slate-300">Atención inmediata en comisarías y fiscalía</p></div></div>
          <a href={`tel:+${SITE.phoneRaw}`} className="btn-gold !px-4 !py-2 text-xs"><Phone size={14} /> Llamar 24 horas</a></div>
      </div></Reveal>

      <div className="space-y-6">
        {SITE.offices.map((o, i) => (<Reveal key={o.id} delay={i * 0.1}><article id={o.id} className="card-lift scroll-mt-20 rounded-lg border-t-4 border-gold bg-white p-6 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gold-dark">{o.tag}</p><h3 className="text-lg font-semibold">{o.name}</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600"><li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" />{o.address}</li>
            <li className="flex gap-2 text-xs text-slate-500"><Navigation size={14} className="shrink-0" />{o.ref}</li><li className="flex gap-2 text-xs text-slate-500"><Clock size={14} className="shrink-0" />{o.hours}</li></ul>
          {i === 0 && <iframe title={`Mapa de ${o.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(o.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-4 h-56 w-full rounded border-0" />}
          <a href={o.map} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded bg-gray-100 py-3 text-sm font-semibold text-navy transition hover:bg-gray-200">Ver en Google Maps <ExternalLink size={14} /></a>
        </article></Reveal>))}
        <div className="grid gap-4 sm:grid-cols-2">
          <a href={`tel:+${SITE.phoneRaw}`} className="card-lift rounded-lg bg-white p-4 shadow-sm"><Phone size={18} className="text-gold-dark" /><p className="mt-2 text-[10px] uppercase tracking-wider text-slate-400">WhatsApp 24 h / urgencias</p><b className="block text-lg text-navy">{SITE.phone}</b></a>
          <a href={`https://wa.me/${SITE.phone2Raw}`} target="_blank" rel="noreferrer" className="card-lift rounded-lg bg-white p-4 shadow-sm"><Phone size={18} className="text-gold-dark" /><p className="mt-2 text-[10px] uppercase tracking-wider text-slate-400">WhatsApp 24 h</p><b className="block text-lg text-navy">{SITE.phone2}</b></a>
          <a href={`mailto:${SITE.email}`} className="card-lift sm:col-span-2 rounded-lg bg-white p-4 shadow-sm"><Mail size={18} className="text-gold-dark" /><p className="mt-2 text-[10px] uppercase tracking-wider text-slate-400">Correo institucional</p><b className="block truncate text-sm text-navy">{SITE.email}</b></a></div>
      </div></div></section>
  </>)
}
