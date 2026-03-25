import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// ── DATOS SIMULADOS (luego vendrán del back-end Spring Boot) ──
const ASESORES = [
  'Laura Gómez',
  'Carlos Mesa',
  'Valentina Ríos',
  'Andrés Parra',
  'Sofía Vélez',
  'Miguel Torres',
]

const PRODUCTOS = [
  { nombre: 'Vestido de ceremonia',  precio: 215000 },
  { nombre: 'Traje elegante niño',   precio: 189900 },
  { nombre: 'Conjunto formal mixto', precio: 175000 },
  { nombre: 'Vestido bautizo',       precio: 145000 },
]

const fmt = (n) => '$' + n.toLocaleString('es-CO')

// ── STEPPER ──
function Stepper({ step }) {
  const pasos = ['Datos de la venta', 'Confirmar', 'Guardado']
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2.5rem' }}>
      {pasos.map((label, i) => {
        const num    = i + 1
        const isDone = step > num
        const isActive = step === num
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center', flex: i < pasos.length - 1 ? 1 : 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '.8rem', fontWeight: 700, flexShrink: 0,
                background: isDone ? '#2DD4A0' : isActive ? '#FF6B6B' : '#f0ece6',
                color:      isDone || isActive ? 'white' : '#9999BB',
              }}>
                {isDone ? '✓' : num}
              </div>
              <span style={{
                fontSize: '.82rem', fontWeight: 500,
                color: isActive || isDone ? '#1A1A2E' : '#9999BB',
              }}>
                {label}
              </span>
            </div>
            {i < pasos.length - 1 && (
              <div style={{
                flex: 1, height: 2, margin: '0 .8rem',
                background: step > num ? '#2DD4A0' : '#f0ece6',
              }} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function Salesrecord() {
  const navigate = useNavigate()

  // Estado del formulario
  const [step,     setStep]     = useState(1)
  const [asesor,   setAsesor]   = useState('')
  const [producto, setProducto] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const [error,    setError]    = useState('')

  // Producto seleccionado
  const prodObj   = PRODUCTOS.find(p => p.nombre === producto)
  const unitario  = prodObj ? prodObj.precio : 0
  const total     = unitario * cantidad

  // ── Paso 1 → 2 ──
  const handleRevisar = () => {
    if (!asesor || !producto) {
      setError('Por favor completa todos los campos')
      return
    }
    setError('')
    setStep(2)
  }

  // ── Paso 2 → 3 ──
  const handleConfirmar = () => {
    // TODO: llamar al back-end (POST /api/ventas)
    console.log('Venta registrada:', { asesor, producto, cantidad, total })
    setStep(3)
  }

  // ── Reset ──
  const handleNueva = () => {
    setAsesor('')
    setProducto('')
    setCantidad(1)
    setError('')
    setStep(1)
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#F7F5F2', color: '#1A1A2E', minHeight: '100vh' }}>

      {/* ── NAV ── */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2.5rem', background: 'white', borderBottom: '1px solid #f0ece6', position: 'sticky', top: 0, zIndex: 100 }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 900, color: '#FF6B6B' }}>
          Mis<span style={{ color: '#1A1A2E' }}>Creaciones</span>
        </span>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <span onClick={() => navigate('/')}          style={styles.navLink}>Inicio</span>
          <span onClick={() => navigate('/dashboard')} style={styles.navLink}>Dashboard</span>
          <span style={{ ...styles.navLink, color: '#FF6B6B' }}>Registrar venta</span>
        </div>
      </nav>

      {/* ── CONTENIDO ── */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '2.5rem 1rem' }}>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 900, marginBottom: '.3rem' }}>
          Registrar venta
        </h1>
        <p style={{ fontSize: '.85rem', color: '#9999BB', marginBottom: '2rem' }}>
          Completa los datos de la venta realizada
        </p>

        <Stepper step={step} />

        {/* ── PASO 1: FORMULARIO ── */}
        {step === 1 && (
          <div style={styles.card}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>

              <div style={styles.field}>
                <label style={styles.label}>Asesor que realizó la venta</label>
                <select
                  value={asesor}
                  onChange={e => setAsesor(e.target.value)}
                  style={styles.select}
                >
                  <option value="">Seleccionar asesor...</option>
                  {ASESORES.map(a => <option key={a}>{a}</option>)}
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Producto vendido</label>
                <select
                  value={producto}
                  onChange={e => setProducto(e.target.value)}
                  style={styles.select}
                >
                  <option value="">Seleccionar producto...</option>
                  {PRODUCTOS.map(p => <option key={p.nombre}>{p.nombre}</option>)}
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Cantidad</label>
                <input
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={e => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Precio total</label>
                <div style={styles.precioDisplay}>
                  {total > 0 ? fmt(total) : '$0'}
                </div>
              </div>
            </div>

            {error && (
              <div style={styles.errorMsg}>{error}</div>
            )}

            <div style={styles.btnRow}>
              <button onClick={handleRevisar} style={styles.btnPrimary}>
                Revisar venta →
              </button>
            </div>
          </div>
        )}

        {/* ── PASO 2: RESUMEN ── */}
        {step === 2 && (
          <div style={styles.card}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', fontWeight: 700, marginBottom: '1.2rem' }}>
              Resumen de la venta
            </div>

            {[
              { label: 'Asesor',          value: asesor },
              { label: 'Producto',        value: producto },
              { label: 'Cantidad',        value: `${cantidad} unidad${cantidad > 1 ? 'es' : ''}` },
              { label: 'Precio unitario', value: fmt(unitario) },
            ].map(row => (
              <div key={row.label} style={styles.resumenRow}>
                <span style={styles.resumenLabel}>{row.label}</span>
                <span style={styles.resumenVal}>{row.value}</span>
              </div>
            ))}

            <div style={styles.resumenTotal}>
              <span style={{ fontSize: '.9rem', color: '#FF6B6B', fontWeight: 500 }}>Total de la venta</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 900, color: '#FF6B6B' }}>
                {fmt(total)}
              </span>
            </div>

            <div style={styles.btnRow}>
              <button onClick={() => setStep(1)} style={styles.btnGhost}>← Editar</button>
              <button onClick={handleConfirmar}  style={styles.btnPrimary}>Confirmar y guardar ✓</button>
            </div>
          </div>
        )}

        {/* ── PASO 3: ÉXITO ── */}
        {step === 3 && (
          <div style={styles.card}>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 900, marginBottom: '.5rem' }}>
                ¡Venta registrada!
              </h2>
              <p style={{ fontSize: '.9rem', color: '#9999BB', marginBottom: '2rem' }}>
                La venta fue guardada correctamente en el sistema
              </p>
              <div style={styles.successBadge}>
                {asesor} · {fmt(total)}
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
                <button onClick={handleNueva}                   style={styles.btnGhost}>Registrar otra venta</button>
                <button onClick={() => navigate('/dashboard')}  style={styles.btnPrimary}>Ver dashboard →</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

const styles = {
  navLink:      { fontSize: '.83rem', color: '#9999BB', cursor: 'pointer', fontWeight: 500 },
  card:         { background: 'white', borderRadius: 20, padding: '2rem', border: '1px solid #f0ece6' },
  field:        { display: 'flex', flexDirection: 'column', gap: '.4rem' },
  label:        { fontSize: '.8rem', fontWeight: 500, color: '#4A4A6A' },
  select:       { padding: '.75rem 1rem', border: '1.5px solid #f0ece6', borderRadius: 12, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', color: '#1A1A2E', outline: 'none', background: 'white' },
  input:        { padding: '.75rem 1rem', border: '1.5px solid #f0ece6', borderRadius: 12, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', color: '#1A1A2E', outline: 'none' },
  precioDisplay:{ padding: '.75rem 1rem', border: '1.5px solid #f0ece6', borderRadius: 12, fontSize: '.9rem', fontWeight: 600, color: '#FF6B6B', background: '#fff0ed' },
  errorMsg:     { background: '#FFE8E8', color: '#C94040', fontSize: '.85rem', padding: '.7rem 1rem', borderRadius: 10, marginTop: '1rem' },
  btnRow:       { display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.8rem' },
  btnPrimary:   { background: '#FF6B6B', color: 'white', border: 'none', padding: '.8rem 2rem', borderRadius: 25, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', fontWeight: 500, cursor: 'pointer' },
  btnGhost:     { background: 'transparent', color: '#1A1A2E', border: '1.5px solid #e0dbd4', padding: '.8rem 2rem', borderRadius: 25, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', fontWeight: 500, cursor: 'pointer' },
  resumenRow:   { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.9rem 0', borderBottom: '1px solid #f9f7f5' },
  resumenLabel: { fontSize: '.85rem', color: '#6B6B8A' },
  resumenVal:   { fontSize: '.9rem', fontWeight: 500, color: '#1A1A2E' },
  resumenTotal: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.2rem', background: '#fff0ed', borderRadius: 14, marginTop: '1rem' },
  successBadge: { display: 'inline-block', background: '#E0FFF6', color: '#0a9e74', fontSize: '.85rem', fontWeight: 500, padding: '.5rem 1.2rem', borderRadius: 20 },
}