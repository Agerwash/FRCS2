
'use client'
import React from 'react'

export default function Home(){
  return (
    <div className="grid" style={{ gap: 12 }}>
      <h1 className="mb-4 text-2xl font-semibold">FRCS2 Made Easy — Upload & Go</h1>
      <div className="card">
        <div className="mb-2">This build needs no database or keys. Just deploy to Vercel.</div>
        <ul>
          <li>🎤 Mock Viva with voice (TTS) + speech recognition notes</li>
          <li>⏱️ Timed Exam mode with countdown</li>
          <li>📦 Pre-seeded questions from typical FRCS Gen Surg / Colorectal recalls</li>
        </ul>
      </div>
      <div className="row" style={{ gap: 8 }}>
        <a className="btn" href="/mock-viva">Start Mock Viva</a>
        <a className="btn-secondary" href="/exam">Start Timed Exam</a>
      </div>
    </div>
  )
}
