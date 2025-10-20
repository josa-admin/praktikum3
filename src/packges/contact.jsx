import React from 'react'

export default function Contact(){
  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:24,alignItems:'start'}}>
      <div>
        <h2 style={{marginTop:0}}>Hubungi saya</h2>
        <p className="lead">Saya tersedia untuk pekerjaan freelance dan posisi penuh waktu. Kirim pesan dan saya akan membalas secepatnya.</p>
        <form onSubmit={(e)=>e.preventDefault()} style={{marginTop:12,display:'grid',gap:10}}>
          <input name="name" placeholder="Nama" style={{padding:10,borderRadius:8,border:'1px solid rgba(0,0,0,0.08)',background:'transparent',color:'inherit'}} />
          <input name="email" placeholder="Email" style={{padding:10,borderRadius:8,border:'1px solid rgba(0,0,0,0.08)',background:'transparent',color:'inherit'}} />
          <textarea name="message" placeholder="Pesan" rows={5} style={{padding:10,borderRadius:8,border:'1px solid rgba(0,0,0,0.08)',background:'transparent',color:'inherit'}} />
          <div><button className="btn" type="submit">Kirim pesan</button></div>
        </form>
      </div>

      <aside className="about-card">
        <h4>Kontak</h4>
        <div style={{color:'var(--muted)',marginTop:8}}>Email: joshagavrila@gmail.com</div>
        <div style={{color:'var(--muted)',marginTop:6}}>Lokasi: UNU Yogyakarta</div>
      </aside>
    </div>
  )
}
