import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Candidato } from '../../types';
import PromessasChart from './PromessasChart';
import SafeImage from '@/components/SafeImage';

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function getData(id: string): Promise<Candidato | null> {
  try {
    const res = await fetch(`${API_URL}/api/candidato/${id}`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return null;
}

export default async function CandidatoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getData(id);
  if (!c) notFound();

  const statusColor: Record<string, string> = {
    concluido: 'bg-green-600',
    em_andamento: 'bg-yellow-600',
    proposto: 'bg-gray-600',
  };

  return (
    <>
      <nav className="mb-4 text-sm" style={{ color: 'var(--muted)' }}>
        <Link href={c.cargoId === 1 ? '/presidentes' : '/governadores'} className="hover:text-blue-400" style={{ color: 'var(--muted)' }}>
          {c.cargo?.nome}s
        </Link>
        {c.cargoId === 2 && (
          <>
            <span className="mx-2">/</span>
            <Link href={`/estado/${c.estado}`} className="hover:text-blue-400" style={{ color: 'var(--muted)' }}>{c.estado}</Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--text)' }}>{c.nome.split(' ').slice(0, 2).join(' ')}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="card-custom p-6 text-center">
            <SafeImage
              src={c.fotoUrl}
              alt={c.nome}
              className="mx-auto mb-4 h-32 w-32 rounded-full object-cover border-4"
              style={{ borderColor: 'var(--border)' } as React.CSSProperties}
            />
            <h2 className="text-xl font-bold" style={{ color: 'var(--text)' }}>{c.nome}</h2>
            <div className="mt-2 space-x-2">
              <span className="partido-badge">{c.partido?.sigla}</span>
              {c.eleito && <span className="badge bg-green-600 text-white">Eleito</span>}
              <span className="badge bg-blue-600">{c.cargo?.nome}</span>
            </div>
            <hr className="my-4" style={{ borderColor: 'var(--border)' }} />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>Salário Bruto</span>
                <strong className="text-green-400">R$ {c.salarioBruto.toFixed(2)}</strong>
              </div>
              <div>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>Salário Líquido</span>
                <strong className="text-blue-400">R$ {c.salarioLiquido.toFixed(2)}</strong>
              </div>
            </div>
            {c.estado && (
              <>
                <hr className="my-4" style={{ borderColor: 'var(--border)' }} />
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{c.estado}</p>
              </>
            )}
            {c.votosRecebidos > 0 && (
              <>
                <hr className="my-4" style={{ borderColor: 'var(--border)' }} />
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Votos: <strong>{c.votosRecebidos.toLocaleString('pt-BR')}</strong></p>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="card-custom p-6">
            <h3 className="mb-2 font-semibold" style={{ color: 'var(--text)' }}>Biografia</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{c.biografia}</p>
            {c.dataNascimento && (
              <p className="mt-2 text-xs" style={{ color: 'var(--muted)' }}>
                Nascimento: {new Date(c.dataNascimento).toLocaleDateString('pt-BR')}
              </p>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-custom">
              <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
                <span className="font-semibold" style={{ color: 'var(--text)' }}>Promessas</span>
                <span className="badge bg-yellow-600">{c.promessas?.length || 0}</span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {(c.promessas || []).map((p) => (
                  <div key={p.id} className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <strong className="text-sm" style={{ color: 'var(--text)' }}>{p.titulo}</strong>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                          {p.descricao?.length > 100 ? p.descricao.substring(0, 100) + '...' : p.descricao}
                        </p>
                        <span className="badge mt-1 text-xs" style={{ backgroundColor: 'var(--border)', color: 'var(--muted)' }}>{p.categoria}</span>
                      </div>
                      <div className="ml-2 text-right" style={{ minWidth: 80 }}>
                        {p.cumprida
                          ? <span className="badge bg-green-600 text-white text-xs">Cumprida</span>
                          : <span className="badge bg-red-600 text-white text-xs">Não cumprida</span>
                        }
                        <div className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>{p.grauCumprimento}%</div>
                      </div>
                    </div>
                  </div>
                ))}
                {(!c.promessas || c.promessas.length === 0) && (
                  <div className="p-4 text-center text-sm" style={{ color: 'var(--muted)' }}>Nenhuma promessa registrada.</div>
                )}
              </div>
            </div>

            <div className="card-custom">
              <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
                <span className="font-semibold" style={{ color: 'var(--text)' }}>Projetos</span>
                <span className="badge bg-blue-600">{c.projetos?.length || 0}</span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {(c.projetos || []).map((p) => (
                  <div key={p.id} className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <strong className="text-sm" style={{ color: 'var(--text)' }}>{p.titulo}</strong>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                          {p.descricao?.length > 120 ? p.descricao.substring(0, 120) + '...' : p.descricao}
                        </p>
                        <span className="badge mt-1 text-xs" style={{ backgroundColor: 'var(--border)', color: 'var(--muted)' }}>{p.categoria}</span>
                      </div>
                      <span className={`badge text-xs ${statusColor[p.status] || 'bg-gray-600'}`}>
                        {p.status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                      </span>
                    </div>
                  </div>
                ))}
                {(!c.projetos || c.projetos.length === 0) && (
                  <div className="p-4 text-center text-sm" style={{ color: 'var(--muted)' }}>Nenhum projeto registrado.</div>
                )}
              </div>
            </div>
          </div>

          <div className="card-custom">
            <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
              <span className="font-semibold" style={{ color: 'var(--text)' }}>Faltas</span>
              <span className="badge bg-red-600">{c.faltas?.length || 0}</span>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {(c.faltas || []).map((f) => (
                <div key={f.id} className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <strong className="text-sm" style={{ color: 'var(--text)' }}>
                        {new Date(f.data).toLocaleDateString('pt-BR')}
                      </strong>
                      <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{f.sessaoTema}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{f.justificativa}</p>
                    </div>
                    <span className={`badge text-xs ${f.tipo === 'justificada' ? 'bg-yellow-600' : 'bg-red-600'}`}>
                      {f.tipo}
                    </span>
                  </div>
                </div>
              ))}
              {(!c.faltas || c.faltas.length === 0) && (
                <div className="p-4 text-center text-sm" style={{ color: 'var(--muted)' }}>Nenhuma falta registrada.</div>
              )}
            </div>
          </div>

          <div className="card-custom p-6">
            <h3 className="mb-4 font-semibold" style={{ color: 'var(--text)' }}>Gráfico de Cumprimento de Promessas</h3>
            <PromessasChart promessas={c.promessas || []} />
          </div>
        </div>
      </div>
    </>
  );
}
