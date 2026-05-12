import AuroraBanner from '@/app/components/AuroraBanner'

const posts = [
  { id: 1, comunidade: 'c/IFCE_Maracanau', titulo: 'Dicas para a prova de cálculo do prof. Colombiano', votos: 142, comentarios: 23, tempo: '3h' },
  { id: 2, comunidade: 'c/Programacao_IF', titulo: 'Repositório com exercícios de PDI — lista completa', votos: 89, comentarios: 11, tempo: '1d' },
  { id: 3, comunidade: 'c/IFCE_Geral', titulo: 'Evento de tecnologia semana que vem no campus!', votos: 56, comentarios: 8, tempo: '2d' },
]

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span style={{
    background: 'rgba(76,175,80,0.12)',
    color: '#4CAF50',
    fontSize: '0.75rem',
    fontWeight: 600,
    padding: '0.2rem 0.65rem',
    borderRadius: '999px',
    border: '1px solid rgba(76,175,80,0.25)',
  }}>
    {children}
  </span>
)

export default async function PerfilPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1b', color: '#d7dadc', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <AuroraBanner />

      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.25rem', marginTop: '-20px', marginBottom: '1.75rem' }}>
          <div style={{
            width: 88, height: 88, borderRadius: '50%',
            background: '#1a2f1b', border: '4px solid #1a1a1b',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2.2rem', fontWeight: 800, color: '#4CAF50',
            flexShrink: 0, boxShadow: '0 0 0 2px rgba(76,175,80,0.3)',
          }}>
            {username[0].toUpperCase()}
          </div>
          <div style={{ paddingBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
              <h1 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800 }}>u/{username}</h1>
              <Badge>Aluno IFCE</Badge>
            </div>
            <p style={{ margin: 0, color: '#818384', fontSize: '0.85rem' }}>342 karma · Membro desde Jan 2025</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1.5rem', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.8rem', color: '#818384', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Posts recentes
            </p>
            {posts.map(p => (
              <div key={p.id} style={{
                background: '#272729', border: '1px solid #343536',
                borderRadius: '10px', overflow: 'hidden', display: 'flex', cursor: 'pointer',
              }}>
                <div style={{
                  background: '#1e1e1f', padding: '0.85rem 0.65rem',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', minWidth: '48px',
                }}>
                  <span style={{ color: '#4CAF50', fontSize: '1rem', lineHeight: 1 }}>▲</span>
                  <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#d7dadc' }}>{p.votos}</span>
                  <span style={{ color: '#5a5a5b', fontSize: '1rem', lineHeight: 1 }}>▼</span>
                </div>
                <div style={{ padding: '0.85rem 1rem', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#4CAF50', fontWeight: 600 }}>{p.comunidade}</span>
                    <span style={{ color: '#5a5a5b', fontSize: '0.7rem' }}>·</span>
                    <span style={{ fontSize: '0.75rem', color: '#818384' }}>{p.tempo}</span>
                  </div>
                  <p style={{ margin: '0 0 0.6rem', fontWeight: 600, fontSize: '0.92rem', lineHeight: 1.4 }}>{p.titulo}</p>
                  <span style={{ fontSize: '0.78rem', color: '#818384' }}>💬 {p.comentarios} comentários</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ background: '#272729', border: '1px solid #343536', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ background: 'rgba(76,175,80,0.15)', padding: '0.85rem 1.1rem', borderBottom: '1px solid #343536' }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: '0.85rem', color: '#4CAF50' }}>Sobre o perfil</p>
              </div>
              <div style={{ padding: '1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem' }}>
                {[
                  { icon: '🎓', text: 'Aluno do IFCE Maracanau' },
                  { icon: '📅', text: 'Membro desde Jan 2025' },
                  { icon: '⬆', text: '342 pontos de karma' },
                  { icon: '📝', text: `${posts.length} posts publicados` },
                ].map(item => (
                  <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#d7dadc' }}>
                    <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#272729', border: '1px solid #343536', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ background: 'rgba(76,175,80,0.15)', padding: '0.85rem 1.1rem', borderBottom: '1px solid #343536' }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: '0.85rem', color: '#4CAF50' }}>Comunidades ativas</p>
              </div>
              <div style={{ padding: '0.75rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {['IFCE_Maracanau', 'Programacao_IF', 'IFCE_Geral'].map(c => (
                  <a key={c} href={`/c/${c}`} style={{
                    display: 'flex', alignItems: 'center', gap: '0.6rem',
                    fontSize: '0.82rem', color: '#d7dadc', textDecoration: 'none',
                    padding: '0.4rem 0', borderBottom: '1px solid #343536',
                  }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: '50%',
                      background: 'rgba(76,175,80,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.85rem', flexShrink: 0,
                    }}>🎓</div>
                    <span>c/{c}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}