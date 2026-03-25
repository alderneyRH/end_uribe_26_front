import { useNavigate } from 'react-router-dom'

const kpis = [
  { label: 'Ventas hoy',        value: '$1.2M',  sub: '↑ 12% vs ayer',        subColor: '#2DD4A0' },
  { label: 'Este mes',          value: '$18.4M', sub: '↑ 8% vs mes anterior', subColor: '#2DD4A0' },
  { label: 'Asesores activos',  value: '6',      sub: 'En tienda hoy',        subColor: '#9999BB' },
  { label: 'Unidades vendidas', value: '134',    sub: '↑ 5% este mes',        subColor: '#2DD4A0' },
  { label: 'Ticket promedio',   value: '$137K',  sub: 'Por venta',            subColor: '#9999BB' },
  { label: 'Meta del mes',      value: '76%',    sub: '↑ En progreso',        subColor: '#FF6B6B' },
]

const topProducts = [
  { rank: '#1', icon: '👗', name: 'Vestido de ceremonia',  units: '43 unidades', revenue: '$9.2M' },
  { rank: '#2', icon: '👔', name: 'Traje elegante niño',   units: '38 unidades', revenue: '$7.2M' },
  { rank: '#3', icon: '🧥', name: 'Conjunto formal mixto', units: '31 unidades', revenue: '$5.4M' },
]

const topAdvisors = [
  { icon: '👩', name: 'Laura Gómez',    sales: '34 ventas · $5.8M', badge: '🏆 Top 1', badgeBg: '#E0FFF6', badgeColor: '#0a9e74' },
  { icon: '👨', name: 'Carlos Mesa',    sales: '28 ventas · $4.1M', badge: 'Top 2',    badgeBg: '#E0FFF6', badgeColor: '#0a9e74' },
  { icon: '👩', name: 'Valentina Ríos', sales: '24 ventas · $3.7M', badge: 'Top 3',    badgeBg: '#E0FFF6', badgeColor: '#0a9e74' },
  { icon: '👨', name: 'Andrés Parra',   sales: '19 ventas · $2.9M', badge: 'Top 4',    badgeBg: '#f0ece6', badgeColor: '#9999BB' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#F7F5F2', color: '#1A1A2E', minHeight: '100vh' }}>

      {/* ── NAV ── */}
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1.2rem 3rem', background: 'white',
        borderBottom: '1px solid #f0ece6', position: 'sticky', top: 0, zIndex: 100,
      }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 900, color: '#FF6B6B' }}>
          Mis<span style={{ color: '#1A1A2E' }}>Creaciones</span>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <span onClick={() => navigate('/dashboard')}     style={styles.navLink}>Dashboard</span>
          <span onClick={() => navigate('/Sales-record')} style={styles.navLink}>Registrar venta</span>
          <button onClick={() => navigate('/login')}       style={styles.btnNav}>Iniciar sesión</button>
        </div>
      </nav>

      {/* ── HERO + KPIs ── */}
      <section style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem', padding: '3.5rem 3rem 2rem', alignItems: 'center' }}>

        <div>
          <span style={styles.tag}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FF6B6B', display: 'inline-block' }} />
            Sistema de control de ventas
          </span>
          <h1 style={styles.h1}>
            Gestiona las ventas de{' '}
            <span style={{ color: '#FF6B6B' }}>Mis Creaciones</span>
          </h1>
          <p style={styles.heroDesc}>
            Monitorea el rendimiento de tus asesores, registra ventas
            y consulta los reportes en tiempo real desde un solo lugar.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => navigate('/Sales-record')} style={styles.btnPrimary}>Registrar venta</button>
            <button onClick={() => navigate('/dashboard')}      style={styles.btnGhost}>Ver dashboard</button>
          </div>
        </div>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {kpis.map(kpi => (
            <div key={kpi.label} style={styles.kpiCard}>
              <div style={styles.kpiLabel}>{kpi.label}</div>
              <div style={styles.kpiValue}>{kpi.value}</div>
              <div style={{ ...styles.kpiSub, color: kpi.subColor }}>{kpi.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TOP PRODUCTOS ── */}
      <section style={styles.section}>
        <div style={styles.secHeader}>
          <h2 style={styles.secTitle}>Productos más vendidos</h2>
          <span style={styles.secLink}>Ver todos →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem' }}>
          {topProducts.map(p => (
            <div key={p.name} style={{ ...styles.card, display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={styles.rankNum}>{p.rank}</div>
              <div style={{ fontSize: '2.2rem' }}>{p.icon}</div>
              <div>
                <div style={{ fontSize: '.9rem', fontWeight: 500, marginBottom: '.2rem' }}>{p.name}</div>
                <div style={{ fontSize: '.78rem', color: '#9999BB' }}>{p.units}</div>
                <div style={{ fontSize: '.85rem', fontWeight: 600, color: '#FF6B6B', marginTop: '.3rem' }}>{p.revenue}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TOP ASESORES ── */}
      <section style={{ ...styles.section, paddingTop: 0 }}>
        <div style={styles.secHeader}>
          <h2 style={styles.secTitle}>Top asesores del mes</h2>
          <span style={styles.secLink}>Ver reportes →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          {topAdvisors.map(a => (
            <div key={a.name} style={{ ...styles.card, textAlign: 'center' }}>
              <div style={styles.avatar}>{a.icon}</div>
              <div style={{ fontSize: '.88rem', fontWeight: 500, marginBottom: '.2rem' }}>{a.name}</div>
              <div style={{ fontSize: '.78rem', color: '#9999BB' }}>{a.sales}</div>
              <span style={{ ...styles.badge, background: a.badgeBg, color: a.badgeColor }}>{a.badge}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

const styles = {
  navLink:   { fontSize: '.85rem', color: '#9999BB', cursor: 'pointer', fontWeight: 500 },
  btnNav:    { background: '#1A1A2E', color: 'white', border: 'none', padding: '.55rem 1.4rem', borderRadius: 20, fontFamily: "'DM Sans', sans-serif", fontSize: '.85rem', fontWeight: 500, cursor: 'pointer' },
  tag:       { display: 'inline-flex', alignItems: 'center', gap: '.5rem', background: '#fff0ed', color: '#FF6B6B', fontSize: '.78rem', fontWeight: 500, padding: '.35rem .9rem', borderRadius: 20, marginBottom: '1.2rem' },
  h1:        { fontFamily: "'Playfair Display', serif", fontSize: '3rem', lineHeight: 1.15, fontWeight: 900, marginBottom: '1rem' },
  heroDesc:  { color: '#6B6B8A', fontSize: '.95rem', lineHeight: 1.75, maxWidth: 400, marginBottom: '2rem' },
  btnPrimary:{ background: '#FF6B6B', color: 'white', border: 'none', padding: '.8rem 2rem', borderRadius: 25, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', fontWeight: 500, cursor: 'pointer' },
  btnGhost:  { background: 'transparent', color: '#1A1A2E', border: '1.5px solid #e0dbd4', padding: '.8rem 2rem', borderRadius: 25, fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', fontWeight: 500, cursor: 'pointer' },
  kpiCard:   { background: 'white', borderRadius: 18, padding: '1.5rem', border: '1px solid #f0ece6' },
  kpiLabel:  { fontSize: '.75rem', color: '#9999BB', fontWeight: 500, marginBottom: '.5rem', textTransform: 'uppercase', letterSpacing: '.05em' },
  kpiValue:  { fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 900, color: '#1A1A2E' },
  kpiSub:    { fontSize: '.75rem', marginTop: '.3rem', fontWeight: 500 },
  section:   { padding: '2rem 3rem' },
  secHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' },
  secTitle:  { fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700 },
  secLink:   { fontSize: '.82rem', color: '#FF6B6B', cursor: 'pointer' },
  card:      { background: 'white', borderRadius: 18, padding: '1.4rem', border: '1px solid #f0ece6' },
  rankNum:   { fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 900, color: '#f0ece6', minWidth: '2rem' },
  avatar:    { width: 48, height: 48, borderRadius: '50%', background: '#fff0ed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', margin: '0 auto .8rem' },
  badge:     { display: 'inline-block', fontSize: '.7rem', padding: '.2rem .6rem', borderRadius: 10, marginTop: '.5rem', fontWeight: 500 },
}