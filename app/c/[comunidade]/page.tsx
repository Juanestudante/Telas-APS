import AuroraBanner from "@/app/components/AuroraBanner"

const posts = [
  { id: 1, user: 'ana.silva', titulo: 'Calendário de provas atualizado — 2025.1', votos: 210, comentarios: 45, tempo: '3h', flair: '📅 Avisos' },
  { id: 2, user: 'marcos_dev', titulo: 'Grupo de estudos de Python — quem topa?', votos: 134, comentarios: 31, tempo: '6h', flair: '💡 Estudos' },
  { id: 3, user: 'julia_arq', titulo: 'Fotos do evento de extensão dessa semana', votos: 98, comentarios: 17, tempo: '1d', flair: '📸 Eventos' },
  { id: 4, user: 'pedro_alves', titulo: 'Dicas para a prova de cálculo do prof. Raimundo', votos: 142, comentarios: 23, tempo: '2d', flair: '📚 Dicas' },
  { id: 5, user: 'leticia_m', titulo: 'Alguém tem o material da aula de POO de sexta?', votos: 67, comentarios: 12, tempo: '3d', flair: '❓ Dúvidas' },
]

function PostCard({ p }: { p: typeof posts[0] }) {
  return (
    <a href={`/post/${p.id}`} style={{ textDecoration: 'none' }}>
      <div style={{
        background: '#272729', border: '1px solid #343536',
        borderRadius: '10px', overflow: 'hidden', display: 'flex', cursor: 'pointer',
      }}>
        <div style={{
          background: '#1e1e1f', padding: '0.85rem 0.6rem',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', minWidth: '52px',
        }}>
          <span style={{ color: '#4CAF50', fontSize: '1rem' }}>▲</span>
          <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#d7dadc' }}>{p.votos}</span>
          <span style={{ color: '#5a5a5b', fontSize: '1rem' }}>▼</span>
        </div>
        <div style={{ padding: '0.85rem 1rem', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
            <span style={{
              background: 'rgba(76,175,80,0.12)', color: '#4CAF50',
              fontSize: '0.7rem', fontWeight: 700, padding: '0.15rem 0.55rem',
              borderRadius: '999px', border: '1px solid rgba(76,175,80,0.2)',
            }}>
              {p.flair}
            </span>
            <span style={{ fontSize: '0.75rem', color: '#818384' }}>
              por <span style={{ color: '#d7dadc', fontWeight: 600 }}>u/{p.user}</span> · {p.tempo}
            </span>
          </div>
          <p style={{ margin: '0 0 0.65rem', fontWeight: 600, fontSize: '0.94rem', color: '#d7dadc', lineHeight: 1.4 }}>{p.titulo}</p>
          <span style={{ fontSize: '0.78rem', color: '#818384' }}>💬 {p.comentarios} comentários</span>
        </div>
      </div>
    </a>
  )
}

export default async function ComunidadePage({ params }: { params: Promise<{ comunidade: string }> }) {
  const { comunidade } = await params

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1b', color: '#d7dadc', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <AuroraBanner />

      <div style={{ background: '#272729', borderBottom: '1px solid #343536' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.25rem', paddingBottom: '0.85rem' }}>
            <div style={{
              width: 68, height: 68, borderRadius: '50%',
              background: '#1a2f1b', border: '4px solid #272729',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.75rem', marginTop: '-24px', flexShrink: 0,
              boxShadow: '0 0 0 2px rgba(76,175,80,0.3)',
            }}>🎓</div>
            <div style={{ flex: 1, paddingBottom: '0.25rem' }}>
              <h1 style={{ margin: '0 0 0.2rem', fontSize: '1.3rem', fontWeight: 800 }}>c/{comunidade}</h1>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#818384' }}>
                <span>👥 1.240 membros</span>
                <span>🟢 34 online</span>
              </div>
            </div>
            <div style={{ paddingBottom: '0.25rem' }}>
              <button style={{
                background: '#4CAF50', color: '#fff', border: 'none',
                borderRadius: '999px', padding: '0.5rem 1.35rem',
                fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem',
              }}>+ Entrar</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '1.5rem 1.25rem', display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{
            background: '#272729', border: '1px solid #343536', borderRadius: '10px',
            padding: '0.75rem 1rem', display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.25rem',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', background: '#1e1e1f',
              border: '1.5px dashed #4CAF50', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '1rem', flexShrink: 0,
            }}>👤</div>
            <input placeholder="Criar uma postagem..." style={{
              flex: 1, background: '#1a1a1b', border: '1px solid #343536',
              borderRadius: '6px', padding: '0.5rem 0.85rem', color: '#d7dadc',
              fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none',
            }} />
          </div>
          {posts.map(p => <PostCard key={p.id} p={p} />)}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ background: '#272729', border: '1px solid #343536', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{
              background: 'linear-gradient(135deg, #0a1a0e, #1a3a1e)',
              padding: '2.5rem 1.1rem 1rem',
            }}>
              <h3 style={{ margin: 0, color: '#4CAF50', fontSize: '0.95rem', fontWeight: 700 }}>Sobre a comunidade</h3>
            </div>
            <div style={{ padding: '1rem 1.1rem' }}>
              <p style={{ margin: '0 0 1rem', fontSize: '0.875rem', color: '#d7dadc', lineHeight: 1.65 }}>
                Espaço dos estudantes do IFCE para compartilhar conteúdo acadêmico, tirar dúvidas e trocar experiências do campus.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.1rem', fontSize: '0.85rem' }}>
                <span>📅 Criada em Março 2025</span>
                <span>👥 1.240 membros</span>
                <span>📝 {posts.length} posts essa semana</span>
              </div>
              <button style={{
                width: '100%', background: '#4CAF50', color: '#fff', border: 'none',
                borderRadius: '999px', padding: '0.6rem',
                fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem',
              }}>+ Entrar na comunidade</button>
            </div>
          </div>

          <div style={{ background: '#272729', border: '1px solid #343536', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ background: 'rgba(76,175,80,0.15)', padding: '0.85rem 1.1rem', borderBottom: '1px solid #343536' }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '0.85rem', color: '#4CAF50' }}>Regras da comunidade</p>
            </div>
            <div style={{ padding: '0.75rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['1. Seja respeitoso', '2. Conteúdo relacionado ao IFCE', '3. Sem spam ou autopublicidade', '4. Cite as fontes'].map(r => (
                <p key={r} style={{ margin: 0, fontSize: '0.82rem', color: '#d7dadc', padding: '0.35rem 0', borderBottom: '1px solid #343536' }}>{r}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}