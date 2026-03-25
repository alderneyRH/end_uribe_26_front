import { useState } from 'react'

export default function RegisterForm({ onSwitchTab }) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm]   = useState('')
  const [error, setError]       = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password !== confirm) {
      setError('Las contraseñas no coinciden')
      return
    }
    setError('')
    // TODO: conectar con el back-end (Spring Boot)
    console.log('Registro con:', email, password)
  }

  return (
    <>
      <h2 style={styles.title}>Crear cuenta ✨</h2>
      <p style={styles.sub}>Únete a Mis Creaciones</p>

      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>Correo electrónico</label>
          <input
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Confirmar contraseña</label>
          <input
            type="password"
            placeholder="Repite tu contraseña"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <button type="submit" style={{ ...styles.btn, marginTop: '.4rem' }}>
          Crear cuenta
        </button>
      </form>

      <p style={styles.terms}>
        ¿Ya tienes cuenta?{' '}
        <span style={styles.link} onClick={() => onSwitchTab('login')}>
          Inicia sesión
        </span>
      </p>
    </>
  )
}

const styles = {
  title: { fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, marginBottom: '.4rem', color: '#1A1A2E' },
  sub:   { fontSize: '.85rem', color: '#9999BB', marginBottom: '1.8rem' },
  error: { background: '#FFE8E8', color: '#C94040', fontSize: '.85rem', padding: '.7rem 1rem', borderRadius: 10, marginBottom: '1rem' },
  field: { marginBottom: '1.2rem' },
  label: { display: 'block', fontSize: '.8rem', fontWeight: 500, color: '#4A4A6A', marginBottom: '.4rem' },
  input: { width: '100%', padding: '.75rem 1rem', border: '1.5px solid #f0e8e0', borderRadius: 12, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', color: '#1A1A2E', outline: 'none' },
  btn:   { width: '100%', padding: '.85rem', background: '#FF6B6B', color: 'white', border: 'none', borderRadius: 30, fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', fontWeight: 500, cursor: 'pointer', marginBottom: '1rem' },
  terms: { fontSize: '.78rem', color: '#9999BB', textAlign: 'center' },
  link:  { color: '#FF6B6B', cursor: 'pointer' },
}