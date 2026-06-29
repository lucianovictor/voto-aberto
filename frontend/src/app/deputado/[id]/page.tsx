import Link from 'next/link';
import { notFound } from 'next/navigation';
import SafeImage from '@/components/SafeImage';

interface Despesa {
  tipo: string;
  valor: number;
  data: string;
  fornecedor: string;
}

interface Projeto {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  status: string;
}

interface Falta {
  id: number;
  data: string;
  justificativa: string;
  tipo: string;
  sessaoTema: string;
}

interface DeputadoDetalhe {
  id: number;
  nome: string;
  partido: string;
  estado: string;
  fotoUrl: string;
  email: string;
  salarioBruto: number;
  salarioLiquido: number;
  verbaUtilizada: number;
  diasTrabalhados: number;
  diasPrevistos: number;
  projetos: Projeto[];
  faltas: Falta[];
  despesas: Despesa[];
}

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function getData(id: string): Promise<DeputadoDetalhe | null> {
  try {
    const res = await fetch(`${API_URL}/api/deputado/${id}`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return null;
}

export default async function DeputadoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getData(id);
  if (!c) notFound();

  const statusColor: Record<string, string> = {
    concluido: 'bg-green-600',
    em_andamento: 'bg-yellow-600',
    proposto: 'bg-gray-600',
  };

  const totalDespesas = c.despesas?.reduce((sum, d) => sum + d.valor, 0) || 0;

  return (
    <>
      <nav className="mb-4 text-sm" style={{ color: 'var(--muted)' }}>
        <Link href="/" className="hover:text-blue-400" style={{ color: 'var(--muted)' }}>Início</Link>
        <span className="mx-2">/</span>
        <Link href="/deputados" className="hover:text-blue-400" style={{ color: 'var(--muted)' }}>Deputados</Link>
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
              <span className="partido-badge">{c.partido}</span>
              <span className="badge bg-blue-600">{c.estado}</span>
              <span className="badge bg-primary">Deputado Federal</span>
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
            <hr className="my-4" style={{ borderColor: 'var(--border)' }} />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>Verba Utilizada</span>
                <strong className="text-yellow-400">R$ {c.verbaUtilizada.toFixed(2)}</strong>
              </div>
              <div>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>Presença</span>
                {c.diasPrevistos > 0 ? (
                  <strong className={c.diasTrabalhados / c.diasPrevistos > 0.8 ? 'text-green-400' : 'text-red-400'}>
                    {c.diasTrabalhados}/{c.diasPrevistos} dias
                  </strong>
                ) : (
                  <strong style={{ color: 'var(--muted)' }}>-</strong>
                )}
              </div>
            </div>
            {c.email && (
              <>
                <hr className="my-4" style={{ borderColor: 'var(--border)' }} />
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{c.email}</p>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {c.despesas && c.despesas.length > 0 && (
            <div className="card-custom">
              <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
                <span className="font-semibold" style={{ color: 'var(--text)' }}>Despesas (Cota Parlamentar)</span>
                <span className="badge bg-yellow-600">Total: R$ {totalDespesas.toFixed(2)}</span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {c.despesas.map((d, i) => (
                  <div key={i} className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <strong className="text-sm" style={{ color: 'var(--text)' }}>{d.tipo}</strong>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                          {d.fornecedor?.substring(0, 80) || d.tipo}
                        </p>
                        {d.data && <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{new Date(d.data).toLocaleDateString('pt-BR')}</p>}
                      </div>
                      <span className="text-sm font-bold text-yellow-400">R$ {d.valor.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-custom">
              <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
                <span className="font-semibold" style={{ color: 'var(--text)' }}>Proposições</span>
                <span className="badge bg-blue-600">{c.projetos?.length || 0}</span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {(c.projetos || []).map((p) => (
                  <div key={p.id} className="p-3">
                    <strong className="text-sm" style={{ color: 'var(--text)' }}>{p.titulo}</strong>
                    <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                      {p.descricao?.length > 150 ? p.descricao.substring(0, 150) + '...' : p.descricao}
                    </p>
                    <div className="mt-1 space-x-1">
                      <span className="badge text-xs" style={{ backgroundColor: 'var(--border)', color: 'var(--muted)' }}>{p.categoria}</span>
                      <span className={`badge text-xs ${statusColor[p.status] || 'bg-gray-600'}`}>
                        {p.status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                      </span>
                    </div>
                  </div>
                ))}
                {(!c.projetos || c.projetos.length === 0) && (
                  <div className="p-4 text-center text-sm" style={{ color: 'var(--muted)' }}>Nenhuma proposição registrada.</div>
                )}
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
                          {f.data ? new Date(f.data).toLocaleDateString('pt-BR') : 'Data desconhecida'}
                        </strong>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{f.sessaoTema}</p>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{f.justificativa?.substring(0, 100)}</p>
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
          </div>
        </div>
      </div>
    </>
  );
}
