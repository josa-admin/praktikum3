import { useState } from 'react'
import About from './packges/about'
import Projects from './packges/project'
import Skills from './packges/skill'
import Contact from './packges/contact'
import './App.css'
import jojo from './assets/jojo.jpg'

function App() {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">Josha Gavrila Pradana <span className="brand-dot">.</span></div>
          <button
            className="nav-toggle"
            onClick={() => setNavOpen((s) => !s)}
            aria-label="Buka tutup navigasi"
          >
            ☰
          </button>
          <nav className={`nav ${navOpen ? 'open' : ''}`} aria-label="Utama">
            <a href="#home" onClick={() => setNavOpen(false)}>Beranda</a>
            <a href="#about" onClick={() => setNavOpen(false)}>Tentang</a>
            <a href="#projects" onClick={() => setNavOpen(false)}>Proyek</a>
            <a href="#skills" onClick={() => setNavOpen(false)}>Keahlian</a>
            <a href="#contact" onClick={() => setNavOpen(false)}>Kontak</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <h1>Hai, saya Josha Gavrila Pradana</h1>
              <p className="lead">Saya membangun aplikasi web modern, mudah diakses, dan responsif — fokus pada performa dan pengalaman pengguna yang baik.</p>
              <p className="hero-ctas">
                <a className="btn" href="#projects">Lihat karya saya</a>
                <a className="btn outline" href="#contact">Hubungi saya</a>
              </p>
            </div>
            <div className="hero-visual" aria-hidden="false">
              <div style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100%'}}>
                {/* tampilkan gambar nyata */}
                <img src={jojo} alt="Foto profil Josha Gavrila Pradana" style={{width:220,height:300,objectFit:'cover',borderRadius:12}} />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container"><About /></div>
        </section>

        <section id="projects" className="section section-alt">
          <div className="container"><Projects /></div>
        </section>

        <section id="skills" className="section">
          <div className="container"><Skills /></div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="container"><Contact /></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>© {new Date().getFullYear()} Josha Gavrila Pradana. Dibangun dengan React + Vite.</div>
          <div className="socials">
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
