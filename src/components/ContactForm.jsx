import { useState } from 'react'
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react'
import { CASE_TYPES, SITE } from '../config/site'

// Envío del formulario:
// - Con PUBLIC_WEB3FORMS_KEY (variable de entorno en Vercel) la consulta llega al correo del estudio vía Web3Forms (gratis).
// - Sin clave, se abre WhatsApp con la consulta ya escrita, para que ninguna consulta se pierda.
const KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [f, setF] = useState({ name: '', phone: '', type: '', msg: '', ok: false, botcheck: false })
  const set = k => e => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (f.botcheck) return
    const text = `Consulta desde la web\nNombre: ${f.name}\nTeléfono: ${f.phone}\nMateria: ${f.type}\nDetalle: ${f.msg}`
    if (!KEY) {
      window.open(`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      setStatus('sent'); return
    }
    setStatus('sending')
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject: `Nueva consulta web: ${f.type}`, from_name: 'Web Abogados & Asociados Magallanes', name: f.name, phone: f.phone, materia: f.type, message: f.msg }),
      })
      const j = await r.json()
      setStatus(j.success ? 'sent' : 'error')
    } catch { setStatus('error') }
  }

  const L = 'mb-1 mt-4 block text-xs font-semibold uppercase tracking-wide text-navy'
  if (status === 'sent') return (<div className="py-12 text-center"><CheckCircle2 className="mx-auto text-gold" size={48} /><h3 className="mt-4 text-xl">Consulta recibida</h3><p className="mt-2 text-sm text-slate-500">Un abogado del estudio se comunicará con usted a la brevedad.</p></div>)
  return (<form onSubmit={submit}>
    <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" checked={f.botcheck} onChange={set('botcheck')} />
    <label className={L} htmlFor="n">Nombres y apellidos completos *</label><input id="n" required className="input" autoComplete="name" placeholder="Ej. Roberto Mendoza Ramos" value={f.name} onChange={set('name')} />
    <label className={L} htmlFor="t">Teléfono directo / WhatsApp *</label><input id="t" required type="tel" className="input" autoComplete="tel" placeholder="+51 900 000 000" value={f.phone} onChange={set('phone')} />
    <label className={L} htmlFor="c">Tipo de caso / materia jurídica *</label>
    <select id="c" required className="input" value={f.type} onChange={set('type')}><option value="">Seleccione la especialidad correspondiente</option>{CASE_TYPES.map(c => <option key={c}>{c}</option>)}</select>
    <label className={L} htmlFor="m">Descripción breve de su situación *</label><textarea id="m" required rows={4} className="input resize-none" placeholder="Detalle las fechas clave, citaciones, juzgado o estado actual del procedimiento…" value={f.msg} onChange={set('msg')} />
    <label className="mt-4 flex gap-2 text-xs text-slate-500"><input type="checkbox" required checked={f.ok} onChange={set('ok')} className="mt-0.5 accent-[#C9A54C]" /><span>Autorizo el tratamiento de mis datos para atender mi consulta, según la <a href="/privacidad" className="underline">Política de privacidad</a>.</span></label>
    {status === 'error' && <p className="mt-4 flex gap-2 rounded bg-red-50 p-3 text-sm text-red-700"><AlertTriangle size={16} className="mt-0.5 shrink-0" />No se pudo enviar. Escríbanos por WhatsApp al {SITE.phone}.</p>}
    <button disabled={status === 'sending'} className="btn-gold mt-5 w-full disabled:opacity-60">{status === 'sending' ? 'Enviando…' : <>Solicitar evaluación de caso <ArrowRight size={16} /></>}</button>
  </form>)
}
