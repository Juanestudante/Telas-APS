'use client'
import { useState } from 'react'

const comentarios = [
  { user: 'maria_ifce', texto: 'Muito útil, obrigada por compartilhar! Passei na prova usando essas dicas.', votos: 34, tempo: '2h' },
  { user: 'joao.dev', texto: 'Tinha essa dúvida faz tempo, salvou demais. O prof realmente cobra muito derivada.', votos: 18, tempo: '3h' },
  { user: 'prof_carlos', texto: 'Complementando: o material da biblioteca também tem exercícios resolvidos sobre isso.', votos: 9, tempo: '5h' },
]

function Comentario({ c }: { c: typeof comentarios[0] }) {
  const [votos, setVotos] = useState(c.votos)
  const [votado, setVotado] = useState<'up' | 'down' | null>(null)

  const votar = (tipo: 'up' | 'down') => {
    if (votado === tipo) {
      setVotos(c.votos)
      setVotado(null)
    } else {
      setVotos(c.votos + (tipo === 'up' ? 1 : -1))
      setVotado(tipo)
    }
  }

  return (
    <div style={{
      background: '#272729',
      border: '1px solid #343536',
      borderLeft: '3px solid #4CAF50',
      borderRadius: '0 10px 10px 0',
      padding: '1rem 1.25rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'rgba(76,175,80,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.8rem', fontWeight: 700, color: '#4CAF50',
        }}>
          {c.user[0].toUpperCase()}
        </div>
        <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#4CAF50' }}>u/{c.user}</span>
        <span style={{ color: '#5a5a5b', fontSize: '0.75rem' }}>· {c.tempo}</span>
      </div>
      <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', lineHeight: 1.65, color: '#d7dadc' }}>{c.texto}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <button onClick={() => votar('up')} style={{
          background: votado === 'up' ? 'rgba(76,175,80,0.15)' : 'none',
          border: 'none', cursor: 'pointer',
          color: votado === 'up' ? '#4CAF50' : '#818384',
          fontSize: '0.9rem', padding: '0.2rem 0.4rem', borderRadius: '4px',
        }}>▲</button>
        <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#d7dadc', minWidth: '20px', textAlign: 'center' }}>{votos}</span>
        <button onClick={() => votar('down')} style={{
          background: votado === 'down' ? 'rgba(255,80,80,0.1)' : 'none',
          border: 'none', cursor: 'pointer',
          color: votado === 'down' ? '#ff6b6b' : '#818384',
          fontSize: '0.9rem', padding: '0.2rem 0.4rem', borderRadius: '4px',
        }}>▼</button>
        <span style={{ color: '#818384', fontSize: '0.78rem', marginLeft: '0.5rem', cursor: 'pointer' }}>Responder</span>
      </div>
    </div>
  )
}

export default function PostClient() {
  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1b', color: '#d7dadc', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ background: '#272729', borderBottom: '1px solid #343536', padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', position: 'sticky', top: 0, zIndex: 10 }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: '#d7dadc', fontWeight: 800, fontSize: '1.1rem' }}>
          🎓 <span style={{ color: '#4CAF50' }}>ReddIF</span>
        </a>
      </div>

      <div style={{ maxWidth: '740px', margin: '0 auto', padding: '1.5rem 1rem' }}>
        <p style={{ margin: '0 0 1rem', fontSize: '0.8rem', color: '#818384' }}>
          <a href="/c/IFCE_Maracanau" style={{ color: '#4CAF50', textDecoration: 'none' }}>c/IFCE_Maracanau</a>
          {' → '}
          <span>Post</span>
        </p>

        <div style={{ background: '#272729', border: '1px solid #343536', borderRadius: '10px', overflow: 'hidden', marginBottom: '1rem' }}>
          <div style={{ display: 'flex' }}>
            <div style={{ background: '#1e1e1f', padding: '1rem 0.65rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', minWidth: '52px' }}>
              <button style={{ background: 'rgba(76,175,80,0.15)', border: 'none', cursor: 'pointer', color: '#4CAF50', fontSize: '1.1rem', borderRadius: '4px', padding: '0.25rem 0.4rem' }}>▲</button>
              <span style={{ fontWeight: 800, fontSize: '1rem', color: '#d7dadc' }}>142</span>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#818384', fontSize: '1.1rem', borderRadius: '4px', padding: '0.25rem 0.4rem' }}>▼</button>
            </div>
            <div style={{ padding: '1.25rem 1.25rem 1rem', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.78rem', color: '#4CAF50', fontWeight: 600 }}>c/IFCE_Maracanau</span>
                <span style={{ color: '#5a5a5b', fontSize: '0.7rem' }}>·</span>
                <span style={{ fontSize: '0.78rem', color: '#818384' }}>postado por</span>
                <a href="/perfil/pedro_alves" style={{ fontSize: '0.78rem', color: '#d7dadc', textDecoration: 'none', fontWeight: 600 }}>u/pedro_alves</a>
                <span style={{ color: '#5a5a5b', fontSize: '0.7rem' }}>· 3h atrás</span>
              </div>
              <h1 style={{ margin: '0 0 1rem', fontSize: '1.3rem', fontWeight: 800, lineHeight: 1.35, color: '#d7dadc' }}>
                Dicas para a prova de cálculo do professor Colombiano
              </h1>
              <p style={{ margin: '0 0 1.25rem', color: '#d7dadc', lineHeight: 1.75, fontSize: '0.95rem' }}>
                Pessoal, separei algumas dicas que me ajudaram bastante na última prova.
                Foquem em <strong style={{ color: '#4CAF50' }}>limites e derivadas</strong>, que são os tópicos mais cobrados.
              </p>
              <p style={{ margin: 0, color: '#d7dadc', lineHeight: 1.75, fontSize: '0.95rem' }}>
                Além disso, revisem os exercícios das listas 3 e 4 — ele repete bastante o estilo. Boa sorte!
              </p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem', borderTop: '1px solid #343536', paddingTop: '0.85rem' }}>
                {['💬 23 comentários', '🔗 Compartilhar', '🔖 Salvar'].map(a => (
                  <button key={a} style={{ background: 'none', border: 'none', color: '#818384', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, padding: '0.3rem 0.5rem', borderRadius: '4px' }}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: '#272729', border: '1px solid #343536', borderRadius: '10px', padding: '1rem 1.25rem', marginBottom: '1.25rem' }}>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.82rem', color: '#818384', fontWeight: 600 }}>
            Comentar como <span style={{ color: '#4CAF50' }}>u/voce</span>
          </p>
          <textarea
            placeholder="O que você acha?"
            style={{ width: '100%', minHeight: '90px', background: '#1a1a1b', border: '1px solid #343536', borderRadius: '8px', color: '#d7dadc', padding: '0.75rem', fontSize: '0.9rem', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit', outline: 'none' }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.6rem' }}>
            <button style={{ background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '999px', padding: '0.55rem 1.4rem', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}>
              Comentar
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {comentarios.map((c, i) => <Comentario key={i} c={c} />)}
        </div>
      </div>
    </div>
  )
}