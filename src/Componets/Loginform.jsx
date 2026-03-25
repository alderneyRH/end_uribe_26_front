import { useState } from 'react'
 
export default function LoginForm({ onSwitchTab, onForgotPassword }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
 
  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: conectar con el back-end (Spring Boot)
    console.log('Login con:', email, password)
  }
 
  return (
    <>
      <h2 style={styles.title}>Hola de nuevo 👋</h2>
      <p style={styles.sub}>Ingresa tus credenciales para continuar</p>
 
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
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
            required
          />
        </div>
 
        <div
          style={styles.forgot}
          onClick={onForgotPassword}
        >
          ¿Olvidaste tu contraseña?
        </div>
 
        <button type="submit" style={styles.btn}>
          Iniciar sesión
        </button>
      </form>
 
      <div style={styles.divider}><span>o</span></div>
 
      <p style={styles.terms}>
        ¿No tienes cuenta?{' '}
        <span style={styles.link} onClick={() => onSwitchTab('register')}>
          Regístrate aquí
        </span>
      </p>
    </>
  )
}
 
const styles = {
  title:   { fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, marginBottom: '.4rem', color: '#1A1A2E' },
  sub:     { fontSize: '.85rem', color: '#9999BB', marginBottom: '1.8rem' },
  field:   { marginBottom: '1.2rem' },
  label:   { display: 'block', fontSize: '.8rem', fontWeight: 500, color: '#4A4A6A', marginBottom: '.4rem' },
  input:   { width: '100%', padding: '.75rem 1rem', border: '1.5px solid #f0e8e0', borderRadius: 12, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', color: '#1A1A2E', outline: 'none' },
  forgot:  { textAlign: 'right', fontSize: '.8rem', color: '#FF6B6B', cursor: 'pointer', marginTop: '-.6rem', marginBottom: '1.2rem' },
  btn:     { width: '100%', padding: '.85rem', background: '#FF6B6B', color: 'white', border: 'none', borderRadius: 30, fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', fontWeight: 500, cursor: 'pointer', marginBottom: '1rem' },
  divider: { display: 'flex', alignItems: 'center', gap: '.8rem', margin: '.5rem 0 1rem', color: '#ccc', fontSize: '.8rem' },
  terms:   { fontSize: '.78rem', color: '#9999BB', textAlign: 'center' },
  link:    { color: '#FF6B6B', cursor: 'pointer' },
}