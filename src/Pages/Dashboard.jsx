import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// ── DATOS SIMULADOS (luego vendrán del back-end Python/Spring Boot) ──
const DATA = {
  dia: {
    bars:    [{ l: '8am', v: 1.2 }, { l: '10am', v: 2.8 }, { l: '12pm', v: 4.1 }, { l: '2pm', v: 3.3 }, { l: '4pm', v: 5.0 }, { l: '6pm', v: 2.4 }],
    kpis:    { total: '$1.2M', units: '18', ticket: '$67K', sub: '↑ 12% vs ayer' },
    title:   'Ventas por hora (hoy)',
    bestDay: '2:00 – 4:00 PM',
  },
  semana: {
    bars:    [{ l: 'Lun', v: 2.4 }, { l: 'Mar', v: 3.1 }, { l: 'Mié', v: 5.0 }, { l: 'Jue', v: 4.2 }, { l: 'Vie', v: 4.8 }, { l: 'Sáb', v: 6.2 }, { l: 'Dom', v: 3.1 }],
    kpis:    { total: '$18.4M', units: '134', ticket: '$137K', sub: '↑ 8% vs semana anterior' },
    title:   'Ventas por día (esta semana)',
    bestDay: 'Sábado',
  },
  mes: {
    bars:    [{ l: 'S1', v: 3.8 }, { l: 'S2', v: 5.2 }, { l: 'S3', v: 6.4 }, { l: 'S4', v: 7.1 }],
    kpis:    { total: '$62.3M', units: '489', ticket: '$127K', sub: '↑ 11% vs mes anterior' },
    title:   'Ventas por semana (este mes)',
    bestDay: 'Semana 4',
  },
}

const advisors = [
  { icon: '👩', name: 'Laura Gómez',    ventas: 34, total: '$5.8M', pct: 100 },
  { icon: '👨', name: 'Carlos Mesa',    ventas: 28, total: '$4.1M', pct: 71  },
  { icon: '👩', name: 'Valentina Ríos', ventas: 24, total: '$3.7M', pct: 64  },
  { icon: '👨', name: 'Andrés Parra',   ventas: 19, total: '$2.9M', pct: 50  },
  { icon: '👩', name: 'Sofía Vélez',    ventas: 16, total: '$2.3M', pct: 40  },
  { icon: '👨', name: 'Miguel Torres',  ventas: 13, total: '$1.8M', pct: 31  },
]

const products = [
  { icon: '👗', name: 'Vestido de ceremonia',  units: 43, rev: '$9.2M', pct: 100 },
  { icon: '👔', name: 'Traje elegante niño',   units: 38, rev: '$7.2M', pct: 88  },
  { icon: '🧥', name: 'Conjunto formal mixto', units: 31, rev: '$5.4M', pct: 72  },
  { icon: '🎀', name: 'Vestido bautizo',        units: 22, rev: '$3.2M', pct: 51  },
]

const rankStyle = [
  { bg: '#FFF0C0', color: '#B8860B', label: '🥇' },
  { bg: '#F0F0F0', color: '#666',    label: '🥈' },
  { bg: '#FFE8DC', color: '#C96A3A', label: '🥉' },
  { bg: '#f7f5f2', color: '#9999BB', label: '4°' },
  { bg: '#f7f5f2', color: '#9999BB', label: '5°' },
  { bg: '#f7f5f2', color: '#9999BB', label: '6°' },
]

export default function Dashboard() {
  const navigate    = useNavigate()
  const [filter, setFilter] = useState('semana')
  const d = DATA[filter]
  const maxBar = Math.max(...d.bars.map(b => b.v))

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#F7F5F2', color: '#1A1A2E', minHeight: '100vh' }}>

      {/* ── NAV ── */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2.5rem', background: 'white', borderBottom: '1px solid #f0ece6', position: 'sticky', top: 0, zIndex: 100 }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 900, color: '#FF6B6B' }}>
          Mis<span style={{ color: '#1A1A2E' }}>Creaciones</span>
        </span>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <span onClick={() => navigate('/')}              style={styles.navLink}>Inicio</span>
          <span style={{ ...styles.navLink, color: '#FF6B6B' }}>Dashboard</span>
          <span onClick={() => navigate('/Sales-record')} style={styles.navLink}>Registrar venta</span>
        </div>
      </nav>

      <div style={{ padding: '2rem 2.5rem' }}>

        {/* ── HEADER ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.8rem' }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 900 }}>Dashboard de ventas</h1>
            <p style={{ fontSize: '.85rem', color: '#9999BB', marginTop: '.2rem' }}>Datos simulados · Marzo 2025</p>
          </div>
          <div style={{ display: 'flex', gap: '.7rem' }}>
            {['dia', 'semana', 'mes'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '.45rem 1.1rem', borderRadius: 20,
                  fontFamily: "'DM Sans', sans-serif", fontSize: '.8rem', fontWeight: 500,
                  cursor: 'pointer', border: '1.5px solid #e0dbd4',
                  background: filter === f ? '#FF6B6B' : 'white',
                  color:      filter === f ? 'white'   : '#9999BB',
                }}
              >
                {f === 'dia' ? 'Día' : f === 'semana' ? 'Semana' : 'Mes'}
              </button>
            ))}
          </div>
        </div>

        {/* ── KPIs ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.8rem' }}>
          {[
            { label: 'Total ventas',      value: d.kpis.total,  sub: d.kpis.sub,             subColor: '#2DD4A0' },
            { label: 'Unidades vendidas', value: d.kpis.units,  sub: '↑ 5% vs período ant.', subColor: '#2DD4A0' },
            { label: 'Ticket promedio',   value: d.kpis.ticket, sub: 'Sin variación',         subColor: '#9999BB' },
            { label: 'Mejor asesor',      value: 'Laura G.',    sub: '34 ventas · $5.8M',    subColor: '#2DD4A0', small: true },
          ].map(kpi => (
            <div key={kpi.label} style={styles.kpiCard}>
              <div style={styles.kpiLabel}>{kpi.label}</div>
              <div style={{ ...styles.kpiVal, fontSize: kpi.small ? '1.1rem' : '1.7rem', paddingTop: kpi.small ? '.3rem' : 0 }}>{kpi.value}</div>
              <div style={{ fontSize: '.75rem', color: kpi.subColor, marginTop: '.3rem', fontWeight: 500 }}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* ── GRÁFICA + TABLA ASESORES ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>

          {/* Gráfica de barras */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>{d.title}</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '.5rem', height: 160, paddingTop: '.5rem' }}>
              {d.bars.map(bar => (
                <div key={bar.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '.4rem', height: '100%' }}>
                  <div style={{ fontSize: '.7rem', fontWeight: 500, color: '#1A1A2E' }}>${bar.v}M</div>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', width: '100%' }}>
                    <div style={{
                      width: '100%', borderRadius: '6px 6px 0 0',
                      background: '#FF6B6B', opacity: .85,
                      height: `${Math.round((bar.v / maxBar) * 100)}%`,
                      minHeight: 4,
                    }} />
                  </div>
                  <div style={{ fontSize: '.68rem', color: '#9999BB' }}>{bar.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabla ranking asesores */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>Ranking de asesores</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '.83rem' }}>
              <thead>
                <tr>
                  {['#', 'Asesor', 'Ventas', 'Total', '%'].map(h => (
                    <th key={h} style={{ textAlign: 'left', fontSize: '.7rem', color: '#9999BB', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.05em', padding: '.5rem .6rem', borderBottom: '1px solid #f0ece6' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {advisors.map((a, i) => (
                  <tr key={a.name}>
                    <td style={{ padding: '.7rem .6rem', borderBottom: i < advisors.length - 1 ? '1px solid #f9f7f5' : 'none' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: '50%', fontSize: '.72rem', fontWeight: 700, background: rankStyle[i].bg, color: rankStyle[i].color }}>
                        {rankStyle[i].label}
                      </span>
                    </td>
                    <td style={{ padding: '.7rem .6rem', borderBottom: i < advisors.length - 1 ? '1px solid #f9f7f5' : 'none' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem' }}>
                        <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#fff0ed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.9rem', flexShrink: 0 }}>{a.icon}</div>
                        {a.name}
                      </div>
                    </td>
                    <td style={{ padding: '.7rem .6rem', fontWeight: 500, borderBottom: i < advisors.length - 1 ? '1px solid #f9f7f5' : 'none' }}>{a.ventas}</td>
                    <td style={{ padding: '.7rem .6rem', fontWeight: 600, color: '#FF6B6B', borderBottom: i < advisors.length - 1 ? '1px solid #f9f7f5' : 'none' }}>{a.total}</td>
                    <td style={{ padding: '.7rem .6rem', borderBottom: i < advisors.length - 1 ? '1px solid #f9f7f5' : 'none' }}>
                      <div style={{ width: 80, background: '#f7f5f2', borderRadius: 10, height: 6, overflow: 'hidden' }}>
                        <div style={{ width: `${a.pct}%`, height: '100%', background: '#FF6B6B', borderRadius: 10 }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── PRODUCTOS + RESUMEN ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

          {/* Productos */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>Productos más vendidos</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
              {products.map((p, i) => (
                <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '.8rem' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', fontWeight: 900, color: '#f0ece6', minWidth: 24 }}>#{i + 1}</div>
                  <div style={{ fontSize: '1.4rem' }}>{p.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '.85rem', fontWeight: 500 }}>{p.name}</div>
                    <div style={{ fontSize: '.75rem', color: '#9999BB' }}>{p.units} unidades</div>
                  </div>
                  <div style={{ width: 80, background: '#f7f5f2', borderRadius: 10, height: 6 }}>
                    <div style={{ width: `${p.pct}%`, height: '100%', background: '#FF6B6B', borderRadius: 10 }} />
                  </div>
                  <div style={{ fontSize: '.82rem', fontWeight: 600, color: '#FF6B6B', minWidth: 50, textAlign: 'right' }}>{p.rev}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Resumen */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>Resumen del período</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '.5rem' }}>
              {[
                { label: 'Día con más ventas', value: d.bestDay },
                { label: 'Producto estrella',  value: 'Vestido ceremonia' },
                { label: 'Asesores activos',   value: '6 de 6' },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.8rem', background: '#f9f7f5', borderRadius: 12 }}>
                  <span style={{ fontSize: '.85rem', color: '#6B6B8A' }}>{row.label}</span>
                  <span style={{ fontSize: '.9rem', fontWeight: 600 }}>{row.value}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.8rem', background: '#fff0ed', borderRadius: 12 }}>
                <span style={{ fontSize: '.85rem', color: '#FF6B6B', fontWeight: 500 }}>Meta del mes</span>
                <span style={{ fontSize: '.9rem', fontWeight: 700, color: '#FF6B6B' }}>76% alcanzada</span>
              </div>
              <div style={{ background: '#f9f7f5', borderRadius: 12, height: 8, overflow: 'hidden' }}>
                <div style={{ width: '76%', height: '100%', background: '#FF6B6B', borderRadius: 12 }} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

const styles = {
  navLink:   { fontSize: '.83rem', color: '#9999BB', cursor: 'pointer', fontWeight: 500 },
  kpiCard:   { background: 'white', borderRadius: 16, padding: '1.3rem 1.5rem', border: '1px solid #f0ece6' },
  kpiLabel:  { fontSize: '.72rem', color: '#9999BB', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '.4rem' },
  kpiVal:    { fontFamily: "'Playfair Display', serif", fontWeight: 900 },
  card:      { background: 'white', borderRadius: 18, padding: '1.5rem', border: '1px solid #f0ece6' },
  cardTitle: { fontFamily: "'Playfair Display', serif", fontSize: '1rem', fontWeight: 700, marginBottom: '1.2rem' },
}