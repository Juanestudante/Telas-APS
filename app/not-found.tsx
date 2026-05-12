'use client'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#1a1a1b',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      padding: '2rem',
    }}>
      <div style={{ textAlign: 'center', maxWidth: '480px', width: '100%' }}>
        {/* Ícone animado */}
        <div style={{
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: 'rgba(76, 175, 80, 0.12)',
          border: '2px solid rgba(76, 175, 80, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 2rem',
          fontSize: '2.5rem',
        }}>
          🔍
        </div>

        <div style={{
          fontSize: '7rem',
          fontWeight: 900,
          color: '#4CAF50',
          lineHeight: 1,
          letterSpacing: '-4px',
          marginBottom: '0.5rem',
        }}>
          404
        </div>

        <h1 style={{
          color: '#d7dadc',
          fontSize: '1.5rem',
          fontWeight: 700,
          margin: '0 0 0.75rem',
        }}>
          Página não encontrada
        </h1>

        <p style={{
          color: '#818384',
          fontSize: '0.95rem',
          lineHeight: 1.7,
          margin: '0 0 2.5rem',
        }}>
          Essa comunidade, post ou perfil não existe ou foi removido.
          Verifique o link e tente novamente.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/" style={{
            background: '#4CAF50',
            color: '#fff',
            padding: '0.7rem 1.75rem',
            borderRadius: '999px',
            fontWeight: 700,
            textDecoration: 'none',
            fontSize: '0.9rem',
            display: 'inline-block',
          }}>
            Ir para o início
          </a>
          <a href="/c/IFCE_Geral" style={{
            background: 'transparent',
            color: '#4CAF50',
            padding: '0.7rem 1.75rem',
            borderRadius: '999px',
            fontWeight: 700,
            textDecoration: 'none',
            fontSize: '0.9rem',
            border: '1.5px solid #4CAF50',
            display: 'inline-block',
          }}>
            Ver comunidades
          </a>
        </div>

        <p style={{ color: '#3d3d3d', marginTop: '3rem', fontSize: '0.8rem' }}>
          © 2026 Reddif · Feito por estudantes, para estudantes
        </p>
      </div>
    </div>
  )
}
