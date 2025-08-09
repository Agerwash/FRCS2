
import './globals.css'
import React from 'react'

export const metadata = { title: 'FRCS2 Made Easy' }

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <body>
        <div className="container">
          <div className="row" style={{ justifyContent:'space-between', marginBottom: 12 }}>
            <div className="nav">
              <a href="/">FRCS2 Made Easy</a>
              <a href="/mock-viva">Mock Viva</a>
              <a href="/exam">Timed Exam</a>
            </div>
            <div className="chip">Standalone (no login)</div>
          </div>
          {children}
        </div>
      </body>
    </html>
  )
}
