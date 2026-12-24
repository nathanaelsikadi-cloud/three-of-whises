import { useState } from 'react'
import { motion } from 'framer-motion'
const colors = { Merah: '#c0283a', Emas: '#e9b44c', Perak: '#cfd6dd', Hijau: '#3f9d63' }
const KEY = 'tow-demo'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
// Titik acak di dalam segitiga pohon
const spot = () => { const y = 110 + Math.random() * 270; const w = (y - 60) * .38; return { x: 200 + (Math.random() * 2 - 1) * w, y } }
const deco = Array.from({ length: 24 }, (_, i) => { const y = 100 + i * 12; return { x: 200 + Math.sin(i * 2.4) * (y - 60) * .4, y, c: Object.values(colors)[i % 4] } })

export default function Tree({ sound }) {
  const [mine, setMine] = useState(load), [edit, setEdit] = useState(false), [sel, setSel] = useState(null), [note, setNote] = useState('')
  const [name, setName] = useState(''), [msg, setMsg] = useState(''), [color, setColor] = useState('Merah')
  const hang = e => {
    e.preventDefault()
    if (!name.trim() || !msg.trim()) return setNote('Isi nama dan pesan dulu.')
    const list = [...mine, { id: Date.now(), name: name.trim(), msg: msg.trim(), color, ...spot(), at: new Date().toISOString() }]
    setMine(list); setEdit(false); setMsg(''); sound(1046)
    try { localStorage.setItem(KEY, JSON.stringify(list)); setNote('DEMO: bola digantung dan tersimpan di perangkat ini saja.') }
    catch { setNote('DEMO: bola digantung, tetapi browser tidak bisa menyimpannya.') }
  }
  return <>
    <h2>Every Christmas wish deserves a place.</h2><p>Leave your message and become part of our Christmas story.</p>
    <svg viewBox="0 0 400 450" className="tree" role="group" aria-label="Pohon harapan">
      <rect x="180" y="390" width="40" height="45" fill="#4a2c1a" />
      {[[50,190,80],[110,270,115],[180,335,145],[250,400,170]].map(([t,b,w]) => <path key={t} d={`M200 ${t} L${200+w} ${b} Q200 ${b+25} ${200-w} ${b}Z`} fill="#1f5c3f" stroke="#143d2b" strokeWidth="4" />)}
      <text x="200" y="68" fontSize="54" textAnchor="middle" fill="#ffd773">★</text>
      {deco.map((d, i) => <circle key={i} className={i % 2 ? 'blink' : ''} style={{ animationDelay: `${i / 5}s` }} cx={d.x} cy={d.y} r={i % 2 ? 3 : 7} fill={i % 2 ? '#fff3b0' : d.c} />)}
      {mine.map(o => <motion.g key={o.id} initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2 }}>
        <g className="swing" tabIndex="0" role="button" aria-label={`Harapan dari ${o.name}`} onClick={() => setSel(o)} onKeyDown={e => e.key === 'Enter' && setSel(o)}>
          <circle cx={o.x} cy={o.y} r="22" fill="transparent" /><circle cx={o.x} cy={o.y} r="13" fill={colors[o.color]} stroke="#fff" strokeWidth="2" /></g></motion.g>)}
    </svg>
    {!mine.length && <p>Belum ada harapan darimu. Gantungkan yang pertama.</p>}
    {note && <p role="status" className="note">{note}</p>}
    <button className="cta" onClick={() => { setEdit(true); setNote('') }}>Create Your Christmas Ornament</button>
    {(edit || sel) && <div className="modal">{sel ? <div className="paper">
      <h3>{sel.name}</h3><p>{sel.msg}</p><small>{new Date(sel.at).toLocaleDateString('id-ID', { dateStyle: 'long' })}</small>
      <button className="cta" onClick={() => setSel(null)}>Tutup</button></div>
    : <form className="paper" onSubmit={hang}>
      <div className="preview" style={{ background: colors[color] }}>{name || 'Namamu'}</div>
      <label>Nama<input value={name} maxLength="40" onChange={e => setName(e.target.value)} /></label>
      <label>Pesan ({msg.length}/180)<textarea value={msg} maxLength="180" onChange={e => setMsg(e.target.value)} /></label>
      <label>Warna<select value={color} onChange={e => setColor(e.target.value)}>{Object.keys(colors).map(c => <option key={c}>{c}</option>)}</select></label>
      {note && <p role="alert">{note}</p>}
      <button className="cta">Hang My Ornament</button><button type="button" onClick={() => setEdit(false)}>Batal</button></form>}</div>}
  </>
}
