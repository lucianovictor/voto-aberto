import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Candidato } from '../../types';

const ESTADOS: Record<string, string> = {
  AC:'Acre',AL:'Alagoas',AP:'Amapá',AM:'Amazonas',BA:'Bahia',CE:'Ceará',
  DF:'Distrito Federal',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',
  MT:'Mato Grosso',MS:'Mato Grosso do Sul',MG:'Minas Gerais',PA:'Pará',
  PB:'Paraíba',PR:'Paraná',PE:'Pernambuco',PI:'Piauí',RJ:'Rio de Janeiro',
  RN:'Rio Grande do Norte',RS:'Rio Grande do Sul',RO:'Rondônia',RR:'Roraima',
  SC:'Santa Catarina',SP:'São Paulo',SE:'Sergipe',TO:'Tocantins',
};

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function getData(sigla: string): Promise<Candidato[]> {
  try {
    const res = await fetch(`${API_URL}/api/estado/${sigla}`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return [];
}

export default async function EstadoPage({ params }: { params: Promise<{ sigla: string }> }) {
  const { sigla } = await params;
  const siglaUpper = sigla.toUpperCase();
  const nomeEstado = ESTADOS[siglaUpper];

  if (!nomeEstado) notFound();

  const candidatos = await getData(siglaUpper);

  return (
    <>
      <nav className="mb-4 text-sm" style={{ color: 'var(--muted)' }}>
        <Link href="/governadores" className="hover:text-white" style={{ color: 'var(--muted)' }}>Governadores</Link>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--text)' }}>{nomeEstado}</span>
      </nav>

      <h1 className="mb-6 text-2xl font-bold" style={{ color: 'var(--text)' }}>
        {nomeEstado} ({siglaUpper})
      </h1>

      <div className="grid gap-4 md:grid-cols-2">
        {candidatos.map((c) => (
          <div key={c.id} className={`card-custom p-6 ${c.eleito ? 'border-green-600' : ''}`}>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold" style={{ color: 'var(--text)' }}>{c.nome}</h2>
                <span className="partido-badge">{c.partido?.sigla}</span>
                {c.eleito && <span className="ml-2 badge bg-green-600 text-white">Eleito</span>}
              </div>
            </div>
            <hr className="my-3" style={{ borderColor: 'var(--border)' }} />
            <div className="mb-3 grid grid-cols-3 text-center text-sm">
              <div>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>Salário Bruto</span>
                <strong style={{ color: 'var(--text)' }}>R$ {c.salarioBruto.toFixed(2)}</strong>
              </div>
              <div>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>Projetos</span>
                <strong style={{ color: 'var(--text)' }}>{c.projetos?.length || 0}</strong>
              </div>
              <div>
                <span className="block text-xs" style={{ color: 'var(--muted)' }}>Faltas</span>
                <strong style={{ color: 'var(--text)' }}>{c.faltas?.length || 0}</strong>
              </div>
            </div>
            <p className="mb-3 text-sm" style={{ color: 'var(--muted)' }}>
              {c.biografia?.length > 200 ? c.biografia.substring(0, 200) + '...' : c.biografia}
            </p>
            <Link href={`/candidato/${c.id}`} className="btn-primary text-sm">
              Ver perfil completo
            </Link>
          </div>
        ))}
        {candidatos.length === 0 && (
          <div className="col-span-2 card-custom p-6 text-center" style={{ color: 'var(--muted)' }}>
            Nenhum candidato encontrado para {nomeEstado}.
          </div>
        )}
      </div>
    </>
  );
}
