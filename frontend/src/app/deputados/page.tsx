import Link from 'next/link';
import SafeImage from '@/components/SafeImage';

interface DeputadoResumo {
  id: number;
  nome: string;
  partido: string;
  estado: string;
  fotoUrl: string;
  verbaUtilizada: number;
  diasTrabalhados: number;
  diasPrevistos: number;
  numProjetos: number;
  numFaltas: number;
}

interface PaginatedResponse {
  data: DeputadoResumo[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

interface Partido {
  id: number;
  sigla: string;
  nome: string;
}

const ESTADOS: Record<string, string> = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas',
  BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo',
  GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul',
  MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná',
  PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte',
  RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina',
  SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
};

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function getDeputados(
  estado?: string, partido?: string, nome?: string, page = 1
): Promise<PaginatedResponse> {
  try {
    const params = new URLSearchParams();
    if (estado) params.set('estado', estado);
    if (partido) params.set('partido', partido);
    if (nome) params.set('nome', nome);
    params.set('page', String(page));
    params.set('per_page', '50');
    const url = `${API_URL}/api/deputados?${params.toString()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return { data: [], total: 0, page: 1, per_page: 50, total_pages: 0 };
}

export default async function DeputadosPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const estado = params.estado;
  const partido = params.partido;
  const nome = params.nome;
  const page = Number(params.page) || 1;
  const { data: deputados, total, page: currentPage, total_pages } = await getDeputados(estado, partido, nome, page);

  return (
    <>
      <nav className="mb-4 text-sm" style={{ color: 'var(--muted)' }}>
        <Link href="/" className="hover:text-blue-400" style={{ color: 'var(--muted)' }}>Início</Link>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--text)' }}>Deputados Federais</span>
      </nav>

      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
          Deputados Federais
        </h1>
        <span className="badge bg-blue-600 text-lg">{total} deputados</span>
      </div>

      <div className="card-custom mb-6 p-4">
        <form className="flex flex-wrap gap-4" method="GET">
          <div>
            <label className="mb-1 block text-xs" style={{ color: 'var(--muted)' }}>Buscar por nome</label>
            <input
              name="nome"
              type="text"
              defaultValue={nome || ''}
              placeholder="Nome do deputado..."
              className="rounded border px-3 py-2 text-sm"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs" style={{ color: 'var(--muted)' }}>Estado</label>
            <select name="estado" className="rounded border px-3 py-2 text-sm" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
              <option value="">Todos</option>
              {Object.entries(ESTADOS).sort(([, a], [, b]) => a.localeCompare(b)).map(([sigla, nome]) => (
                <option key={sigla} value={sigla} {...(sigla === estado ? { selected: true } : {})}>{nome} ({sigla})</option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button type="submit" className="btn-outline text-sm py-2 px-3" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
              Filtrar
            </button>
            <Link href="/deputados" className="btn-outline text-sm py-2" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
              Limpar
            </Link>
          </div>
        </form>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b text-xs uppercase" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            <tr>
              <th className="px-4 py-3">Foto</th>
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">Partido</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Verba Utilizada</th>
              <th className="px-4 py-3 text-center">Faltas</th>
              <th className="px-4 py-3 text-center">Projetos</th>
              <th className="px-4 py-3">Presença</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {deputados.map((c) => (
              <tr key={c.id} className="border-b" style={{ borderColor: 'var(--border)' }}>
                <td className="px-4 py-3">
                  <SafeImage src={c.fotoUrl} alt={c.nome} className="h-10 w-10 rounded-full object-cover" />
                </td>
                <td className="px-4 py-3 font-medium" style={{ color: 'var(--text)' }}>{c.nome}</td>
                <td className="px-4 py-3"><span className="partido-badge">{c.partido}</span></td>
                <td className="px-4 py-3"><span className="badge bg-blue-600">{c.estado}</span></td>
                <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>R$ {c.verbaUtilizada.toFixed(2)}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`badge ${c.numFaltas > 10 ? 'bg-red-600' : c.numFaltas > 5 ? 'bg-yellow-600' : 'bg-green-600'}`}>
                    {c.numFaltas}
                  </span>
                </td>
                <td className="px-4 py-3 text-center"><span className="badge bg-blue-600">{c.numProjetos}</span></td>
                <td className="px-4 py-3">
                  {c.diasPrevistos > 0 ? (
                    <div className="w-24 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                      <div
                        className={`h-5 rounded-full text-xs text-white text-center leading-5 ${c.diasTrabalhados / c.diasPrevistos > 0.8 ? 'bg-green-600' : 'bg-yellow-600'}`}
                        style={{ width: `${Math.round((c.diasTrabalhados / c.diasPrevistos) * 100)}%` }}
                      >
                        {c.diasTrabalhados}/{c.diasPrevistos}
                      </div>
                    </div>
                  ) : (
                    <span style={{ color: 'var(--muted)' }}>-</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/deputado/${c.id}`} className="btn-outline text-xs py-1" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                    Ver
                  </Link>
                </td>
              </tr>
            ))}
            {deputados.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center" style={{ color: 'var(--muted)' }}>
                  Nenhum deputado encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {total_pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          {currentPage > 1 && (
            <Link
              href={`/deputados?${new URLSearchParams({ ...Object.fromEntries(Object.entries(params).filter(([, v]) => v)), page: String(currentPage - 1) })}`}
              className="btn-outline text-sm py-2 px-4"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              &laquo; Anterior
            </Link>
          )}
          <span className="text-sm" style={{ color: 'var(--muted)' }}>
            Página {currentPage} de {total_pages} ({total} deputados)
          </span>
          {currentPage < total_pages && (
            <Link
              href={`/deputados?${new URLSearchParams({ ...Object.fromEntries(Object.entries(params).filter(([, v]) => v)), page: String(currentPage + 1) })}`}
              className="btn-outline text-sm py-2 px-4"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              Próxima &raquo;
            </Link>
          )}
        </div>
      )}
    </>
  );
}
