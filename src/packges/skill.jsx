import React from 'react'

const skills = ['React','JavaScript','TypeScript','CSS','Vite','Accessibility','Testing','D3']

export default function Skills(){
  return (
    <div>
      <h2 style={{marginTop:0}}>Keahlian</h2>
      <p className="lead">Alat dan teknologi yang saya gunakan untuk membangun aplikasi web modern.</p>
      <div className="skills" style={{marginTop:12}}>
        {skills.map(s=> <div className="skill" key={s}>{s}</div>)}
      </div>
    </div>
  )
}
