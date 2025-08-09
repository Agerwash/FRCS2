
'use client'
import React from 'react'
import data from '@/data/questions.json'

type QA = { id:string, question:string, answer:string[], tags?:string[], specialty?:string }

export default function MockViva(){
  const [items] = React.useState<QA[]>(data as any)
  const [idx, setIdx] = React.useState(0)
  const [voiceOn, setVoiceOn] = React.useState(true)
  const [micOn, setMicOn] = React.useState(false)
  const [notes, setNotes] = React.useState<Record<string,string>>({})
  const [interim, setInterim] = React.useState('')

  React.useEffect(()=>{
    if (voiceOn && items[idx]?.question){
      try{ const u = new SpeechSynthesisUtterance(items[idx].question); window.speechSynthesis.cancel(); window.speechSynthesis.speak(u) }catch{}
    }
  }, [idx, voiceOn, items])

  React.useEffect(()=>{
    const SR:any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) return
    const rec = new SR(); rec.lang = 'en-GB'; rec.continuous = true; rec.interimResults = true
    rec.onresult = (ev:any)=>{
      let f=''; let it=''
      for (let i=ev.resultIndex;i<ev.results.length;i++){ const r=ev.results[i]; const t=r[0]?.transcript||''; if (r.isFinal) f+=t+' '; else it+=t+' ' }
      if (f){ const id=items[idx]?.id; if (id) setNotes(n=>({...n,[id]:((n[id]||'')+(n[id]?' ':'')+f).trim()})); setInterim('') } else setInterim(it)
    }
    rec.onend = ()=>{ if (micOn) try{ rec.start() }catch{} }
    if (micOn) try{ rec.start() }catch{}
    return ()=>{ try{ rec.stop() }catch{} }
  }, [micOn, idx, items])

  const q = items[idx]
  return (
    <div className="grid" style={{ gap: 10 }}>
      <h1 className="mb-4 text-2xl font-semibold">Mock Viva</h1>
      <div className="card">
        <div className="row" style={{ justifyContent:'space-between', alignItems:'center' }}>
          <div className="chip">{idx+1} / {items.length}</div>
          <div className="row" style={{ gap: 8, flexWrap:'wrap' }}>
            <label><input type="checkbox" checked={voiceOn} onChange={e=>setVoiceOn(e.target.checked)} /> Voice</label>
            <button className="btn-secondary" onClick={()=>{ try{ window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(q?.question||'')) }catch{} }}>Repeat</button>
            <button className="btn-secondary" onClick={()=> setMicOn(v=>!v)}>{micOn ? 'Stop mic' : 'Start mic'}</button>
            <button className="btn-secondary" onClick={()=> setIdx(i=> Math.max(0,i-1))} disabled={idx===0}>Prev</button>
            <button className="btn" onClick={()=> setIdx(i=> Math.min(items.length-1,i+1))} disabled={idx===items.length-1}>Next</button>
          </div>
        </div>
        {q ? (
          <div className="card">
            <div className="text-sm" style={{ color:'var(--muted)' }}>{q.specialty||'General'} • {(q.tags||[]).join(', ')}</div>
            <div className="font-semibold">{q.question}</div>
            {interim && <div className="chip">Listening… {interim}</div>}
            <div className="mt-2 text-sm" style={{ color:'var(--muted)' }}>Model answer:</div>
            <ul className="ml-5 text-sm" style={{ paddingLeft: 16 }}>{(q.answer||[]).map((a,i)=>(<li key={i}>{a}</li>))}</ul>
            <div className="mt-2">
              <label className="text-sm" style={{ color:'var(--muted)' }}>Your viva notes</label>
              <textarea rows={4} value={notes[q.id]||''} onChange={e=> setNotes(n=> ({ ...n, [q.id]: e.target.value }))} />
            </div>
          </div>
        ) : <div className="card">No questions.</div>}
      </div>
    </div>
  )
}
