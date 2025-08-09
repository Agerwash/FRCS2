
'use client'
import React from 'react'
import data from '@/data/questions.json'

type QA = { id:string, question:string, answer:string[], tags?:string[], specialty?:string }

export default function Exam(){
  const [items] = React.useState<QA[]>(data as any)
  const [count, setCount] = React.useState(6)
  const [duration, setDuration] = React.useState(30)
  const [selected, setSelected] = React.useState<QA[]>([])
  const [state, setState] = React.useState<'setup'|'run'|'review'>('setup')
  const [endAt, setEndAt] = React.useState<number>(0)
  const [now, setNow] = React.useState<number>(Date.now())

  React.useEffect(()=>{ const t=setInterval(()=> setNow(Date.now()), 500); return ()=> clearInterval(t) }, [])

  function start(){
    const shuffled = [...items].sort(()=> Math.random()-0.5).slice(0, Math.min(count, items.length))
    setSelected(shuffled)
    setEndAt(Date.now() + duration*60*1000)
    setState('run')
  }

  const left = Math.max(0, Math.floor((endAt - now)/1000))
  const mm = String(Math.floor(left/60)).padStart(2,'0'); const ss = String(left%60).padStart(2,'0')

  if (state==='setup') return (
    <div className="grid" style={{ gap: 10 }}>
      <h1 className="mb-4 text-2xl font-semibold">Timed Exam</h1>
      <div className="card grid" style={{ gap: 10 }}>
        <div className="row" style={{ gap: 10 }}>
          <div style={{ minWidth: 220 }}><label>Question count</label><input type="number" value={count} onChange={e=> setCount(parseInt(e.target.value||'6'))} /></div>
          <div style={{ minWidth: 220 }}><label>Duration (minutes)</label><input type="number" value={duration} onChange={e=> setDuration(parseInt(e.target.value||'30'))} /></div>
        </div>
        <button className="btn" onClick={start}>Start</button>
      </div>
    </div>
  )

  if (state==='run') return (
    <div className="grid" style={{ gap: 10 }}>
      <h1 className="mb-4 text-2xl font-semibold">Timed Exam</h1>
      <div className="card">
        <div className="row" style={{ justifyContent:'space-between', alignItems:'center' }}>
          <div className="chip">Time left: {mm}:{ss}</div>
          <button className="btn-secondary" onClick={()=> setState('review')}>Finish now</button>
        </div>
        <ol style={{ lineHeight: 1.6 }}>
          {selected.map((q)=>(
            <li key={q.id} style={{ margin:'10px 0' }}>
              <div className="font-semibold">{q.question}</div>
              <details style={{ marginTop: 6 }}>
                <summary>Model answer</summary>
                <ul className="ml-5 text-sm" style={{ paddingLeft: 16 }}>{(q.answer||[]).map((a,idx)=>(<li key={idx}>{a}</li>))}</ul>
              </details>
            </li>
          ))}
        </ol>
      </div>
      {left===0 && state==='run' && setState('review')}
    </div>
  )

  return (
    <div className="grid" style={{ gap: 10 }}>
      <h1 className="mb-4 text-2xl font-semibold">Review</h1>
      <div className="card">
        <ol style={{ lineHeight: 1.6 }}>
          {selected.map((q)=>(
            <li key={q.id} style={{ margin:'10px 0' }}>
              <div className="font-semibold">{q.question}</div>
              <ul className="ml-5 text-sm" style={{ paddingLeft: 16 }}>{(q.answer||[]).map((a,idx)=>(<li key={idx}>{a}</li>))}</ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
