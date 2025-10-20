import React from "react";
import jojo from '../assets/jojo.jpg'

export default function About() {
  const imgSrc = jojo

  return (
    <div className="about-grid">
      <aside className="about-card">
        {/* Foto profil: tampilkan gambar nyata */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 220,
            borderRadius: 10,
            background:
              "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(14,165,233,0.04))",
          }}
        >
          <img
            src={imgSrc}
            alt="Foto profil Josha Gavrila Pradana"
            style={{ width: 120, height: 180, objectFit: "cover", borderRadius: 8 }}
          />
        </div>
        <h3 style={{ marginTop: 14 }}>Josha Gavrila Pradana</h3>
        <div style={{ color: "var(--muted)" }}>
          Mahasiswa Teknik Informatika UNU Yogyakarta        </div>
      </aside>
      <div>
        <h2>Tentang saya</h2>
        <p className="lead">
          Saya merancang dan membangun aplikasi web yang cepat dan mudah
          diakses. Saya menikmati menyederhanakan masalah kompleks menjadi
          pengalaman pengguna yang elegan.
        </p>
        <p>
          Area fokus saya meliputi React, CSS modern, dan pembuatan komponen
          yang mudah diskalakan. Saya peduli pada ergonomi pengembang,
          pengujian, dan pengalaman pengguna yang baik.
        </p>
        <p>
          Saat ini tersedia untuk proyek freelance dan posisi penuh waktu. Ayo
          bangun sesuatu yang hebat bersama.
        </p>
      </div>
    </div>
  );
}
