import { useState } from 'react'
import LoginForm      from '../Componets/Loginform.jsx'
import RegisterForm   from '../Componets/RegisterForm.jsx'
import ForgotPassword from '../Componets/ForgotPassword.jsx'
 
export default function Login() {
  // 'login' | 'register' | 'forgot'
  const [activeTab, setActiveTab] = useState('login')
 
  return (
    <div style={styles.page}>
 
      {/* ── LADO IZQUIERDO (decorativo) ── */}
      <div style={styles.left}>
        <div style={styles.logo}>
          Mis<span style={{ color: 'white' }}>Creaciones</span>
        </div>
        <div>
          <h2 style={styles.leftTitle}>Bienvenido de nuevo</h2>
          <p style={styles.leftSub}>
            Accede a tu cuenta para gestionar ventas,
            asesores y reportes de tu tienda.
          </p>
        </div>
        <div style={styles.dots}>
          <span style={{ ...styles.dot, opacity: 1 }} />
          <span style={styles.dot} />
          <span style={styles.dot} />
        </div>
      </div>
 
      {/* ── LADO DERECHO (formularios) ── */}
      <div style={styles.right}>
 
        {/* Tabs — solo visibles en login y register */}
        {activeTab !== 'forgot' && (
          <div style={styles.tabs}>
            {['login', 'register'].map((tab, i) => (
              <div
                key={tab}
                style={{
                  ...styles.tab,
                  color:       activeTab === tab ? '#FF6B6B' : '#9999BB',
                  borderBottom: activeTab === tab ? '2px solid #FF6B6B' : '2px solid transparent',
                }}
                onClick={() => setActiveTab(tab)}
              >
                {i === 0 ? 'Iniciar sesión' : 'Registrarse'}
              </div>
            ))}
          </div>
        )}
 
        {/* Contenido según tab activo */}
        {activeTab === 'login'    && <LoginForm      onSwitchTab={setActiveTab} onForgotPassword={() => setActiveTab('forgot')} />}
        {activeTab === 'register' && <RegisterForm   onSwitchTab={setActiveTab} />}
        {activeTab === 'forgot'   && <ForgotPassword onBack={() => setActiveTab('login')} />}
 
      </div>
    </div>
  )
}
 
const styles = {
  page:      { display: 'grid', gridTemplateColumns: '1fr 1fr', width: '100vw', minHeight: '100vh' },
  left:      { background: '#1A1A2E', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: 'white' },
  logo:      { fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 900, color: '#FF6B6B' },
  leftTitle: { fontFamily: "'Playfair Display', serif", fontSize: '2rem', lineHeight: 1.2, marginBottom: '1rem' },
  leftSub:   { color: '#9999BB', fontSize: '.95rem', lineHeight: 1.7 },
  dots:      { display: 'flex', gap: '.8rem' },
  dot:       { width: 10, height: 10, borderRadius: '50%', background: '#FF6B6B', opacity: .4, display: 'inline-block' },
  right:     { background: 'white', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  tabs:      { display: 'flex', borderBottom: '2px solid #f0e8e0', marginBottom: '2rem' },
  tab:       { flex: 1, padding: '.8rem', textAlign: 'center', fontSize: '.9rem', fontWeight: 500, cursor: 'pointer', marginBottom: -2, transition: '.2s' },
}
 