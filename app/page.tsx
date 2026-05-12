import Link from 'next/link';

export default function Home() {
  return (
      <main style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h1>Feed principal</h1>

                  {/* Link para a Comunidade */}
                        <Link href="/c/games">Comunidade games</Link>

                              {/* Link para o Perfil (substitua 'seu-nome' por qualquer nome para testar) */}
                                    <Link href="/perfil/juan">Ir pro perfil</Link>

                                          {/* Link para o Post (substitua '1' por qualquer ID) */}
                                                <Link href="/post/1">Ver post</Link>

                                                      {/* Link para forçar o Erro 404 (basta apontar para uma rota que não existe) */}
                                                            <Link href="/rota-que-nao-existe">Ir para página de erro 404</Link>
                                                                </main>
                                                                  );
                                                                  }