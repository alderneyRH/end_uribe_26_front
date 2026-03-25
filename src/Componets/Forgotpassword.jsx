import { useState } from 'react'

export default function ForgotPassword({ onBack }) {
  const [email, setSent]   = useState('')
  const [sent, setSentMsg] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: conectar con el back-end (Spring Boot)
    console.log('Recuperar contraseña para:', email)
    setSentMsg(true)
  }

  return (
    <>
      <div style={styles.back} onClick={onBack}>← Volver al login</div>

      <h2 style={styles.title}>Recuperar contraseña 🔑</h2>
      <p style={styles.sub}>Te enviaremos un enlace a tu correo</p>

      {sent && (
        <div style={styles.success}>
          ¡Correo enviado! Revisa tu bandeja de entrada.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>Correo electrónico</label>
          <input
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={e => setSent(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <button type="submit" style={styles.btn}>
          Enviar enlace
        </button>
      </form>

      <p style={styles.terms}>
        ¿Recordaste tu contraseña?{' '}
        <span style={styles.link} onClick={onBack}>Inicia sesión</span>
      </p>
    </>
  )
}

const styles = {
  back:    { display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.85rem', color: '#9999BB', cursor: 'pointer', marginBottom: '1.5rem' },
  title:   { fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, marginBottom: '.4rem', color: '#1A1A2E' },
  sub:     { fontSize: '.85rem', color: '#9999BB', marginBottom: '1.8rem' },
  success: { background: '#E0FFF6', borderRadius: 12, padding: '1rem 1.2rem', fontSize: '.85rem', color: '#0a9e74', marginBottom: '1rem' },
  field:   { marginBottom: '1.2rem' },
  label:   { display: 'block', fontSize: '.8rem', fontWeight: 500, color: '#4A4A6A', marginBottom: '.4rem' },
  input:   { width: '100%', padding: '.75rem 1rem', border: '1.5px solid #f0e8e0', borderRadius: 12, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', color: '#1A1A2E', outline: 'none' },
  btn:     { width: '100%', padding: '.85rem', background: '#FF6B6B', color: 'white', border: 'none', borderRadius: 30, fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', fontWeight: 500, cursor: 'pointer', marginBottom: '1rem' },
  terms:   { fontSize: '.78rem', color: '#9999BB', textAlign: 'center' },
  link:    { color: '#FF6B6B', cursor: 'pointer' },
}