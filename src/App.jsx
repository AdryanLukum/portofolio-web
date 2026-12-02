import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [daftarKarya, setDaftarKarya] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000/api/karya')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Gagal mengambil data dari server API')
        }
        return res.json()
      })
      .then((data) => {
        setDaftarKarya(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <main style={{ maxWidth: '820px', margin: '0 auto', padding: '2.5rem 1.5rem', textAlign: 'left' }}>
      <header style={{ borderBottom: '2px solid #7f1d1d', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Adryan Ramadhan Lukum</h1>
        <p style={{ margin: '0.4rem 0 0', opacity: 0.8 }}>
          Full-Stack Web Developer &bull; Portofolio Berbasis Docker
        </p>
      </header>

      <section>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Daftar Proyek</h2>

        {loading && <p>Memuat data proyek dari container API...</p>}

        {error && (
          <p style={{ color: '#f87171', background: '#450a0a', padding: '0.75rem 1rem', borderRadius: '8px' }}>
            Error: {error}
          </p>
        )}

        {!loading && !error && (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {daftarKarya.map((item) => (
              <article
                key={item.id}
                style={{
                  border: '1px solid rgba(127, 29, 29, 0.45)',
                  borderLeft: '4px solid #991b1b',
                  borderRadius: '8px',
                  padding: '1.25rem',
                  backgroundColor: 'rgba(127, 29, 29, 0.08)'
                }}
              >
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem' }}>{item.nama_proyek}</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.85 }}>
                  <strong>Tech Stack:</strong> {item.tech_stack}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App