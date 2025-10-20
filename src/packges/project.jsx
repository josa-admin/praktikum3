import React from 'react'

const sample = [
  {title:'Design System UI', desc:'Perpustakaan komponen dan design system untuk produk internal.', tech:'React, Storybook', type: 'design'},
  {title:'Toko Online (SPA)', desc:'Pengalaman belanja cepat dan dapat diakses dengan routing sisi-klien.', tech:'React, Vite', type: 'store'},
  {title:'Dashboard Analitik', desc:'Chart dan visualisasi data yang dapat digunakan ulang untuk aplikasi web.', tech:'React, D3', type: 'dashboard'}
]

export default function Projects(){
  return (
    <div>
      <h2 style={{marginTop:0}}>Proyek Pilihan</h2>
      <div className="projects-grid" style={{marginTop:16}}>
        {sample.map((p,i)=> (
          <article className="project-card" key={i}>
            <div className="project-thumb" aria-hidden style={{display:'flex',alignItems:'center',justifyContent:'center',height:120,borderRadius:8,overflow:'hidden',background:'linear-gradient(180deg, rgba(0,0,0,0.03), rgba(0,0,0,0.01))'}}>
              {p.type === 'design' && (
                <svg width="84" height="64" viewBox="0 0 84 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Design system thumbnail">
                  <rect width="84" height="64" rx="6" fill="#6D28D9" opacity="0.12"/>
                  <g transform="translate(8 8)" fill="#6D28D9">
                    <rect x="0" y="0" width="20" height="12" rx="2" fill="#7C3AED" />
                    <rect x="26" y="0" width="20" height="12" rx="2" fill="#5B21B6" />
                    <rect x="52" y="0" width="20" height="12" rx="2" fill="#7C3AED" />
                    <rect x="0" y="18" width="72" height="8" rx="2" fill="#C7B3F5" />
                    <rect x="0" y="30" width="28" height="8" rx="2" fill="#EDE7FF" />
                  </g>
                </svg>
              )}

              {p.type === 'store' && (
                <svg width="84" height="64" viewBox="0 0 84 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Toko online thumbnail">
                  <rect width="84" height="64" rx="6" fill="#0EA5E9" opacity="0.12"/>
                  <g transform="translate(16 12)" fill="#0369A1">
                    <path d="M2 2h28l4 20H6L2 2z" fill="#0891B2" opacity="0.95"/>
                    <circle cx="8" cy="30" r="4" fill="#0369A1" />
                    <circle cx="28" cy="30" r="4" fill="#0369A1" />
                  </g>
                </svg>
              )}

              {p.type === 'dashboard' && (
                <svg width="84" height="64" viewBox="0 0 84 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dashboard thumbnail">
                  <rect width="84" height="64" rx="6" fill="#10B981" opacity="0.12"/>
                  <g transform="translate(10 10)" fill="#059669">
                    <rect x="0" y="28" width="8" height="16" rx="1" fill="#059669" />
                    <rect x="14" y="18" width="8" height="26" rx="1" fill="#10B981" />
                    <rect x="28" y="6" width="8" height="38" rx="1" fill="#34D399" />
                    <rect x="42" y="22" width="18" height="22" rx="1" fill="#059669" />
                  </g>
                </svg>
              )}
            </div>
            <h4>{p.title}</h4>
            <div className="project-meta">{p.tech}</div>
            <p style={{marginTop:8,color:'var(--muted)'}}>{p.desc}</p>
            <p style={{marginTop:12}}><a className="btn" href="#contact">Lihat detail</a></p>
          </article>
        ))}
      </div>
    </div>
  )
}
