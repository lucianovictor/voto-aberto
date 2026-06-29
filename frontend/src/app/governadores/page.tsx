import Link from 'next/link';
import { Candidato } from '../types';

const REGIOES: Record<string, string[]> = {
  'NORTE': ['AC','AP','AM','PA','RO','RR','TO'],
  'NORDESTE': ['AL','BA','CE','MA','PB','PE','PI','RN','SE'],
  'CENTRO-OESTE': ['DF','GO','MT','MS'],
  'SUDESTE': ['ES','MG','RJ','SP'],
  'SUL': ['PR','RS','SC'],
};

const ESTADOS: Record<string, string> = {
  AC:'Acre',AL:'Alagoas',AP:'Amapá',AM:'Amazonas',BA:'Bahia',CE:'Ceará',
  DF:'Distrito Federal',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',
  MT:'Mato Grosso',MS:'Mato Grosso do Sul',MG:'Minas Gerais',PA:'Pará',
  PB:'Paraíba',PR:'Paraná',PE:'Pernambuco',PI:'Piauí',RJ:'Rio de Janeiro',
  RN:'Rio Grande do Norte',RS:'Rio Grande do Sul',RO:'Rondônia',RR:'Roraima',
  SC:'Santa Catarina',SP:'São Paulo',SE:'Sergipe',TO:'Tocantins',
};

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function getData(): Promise<Candidato[]> {
  try {
    const res = await fetch(`${API_URL}/api/governadores`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return [];
}

export default async function GovernadoresPage() {
  const governadores = await getData();
  const porEstado: Record<string, Candidato[]> = {};
  governadores.forEach((g) => {
    if (!porEstado[g.estado]) porEstado[g.estado] = [];
    porEstado[g.estado].push(g);
  });

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold" style={{ color: 'var(--text)' }}>Governadores por Estado</h1>
      {Object.entries(REGIOES).map(([regiao, ufs]) => (
        <section key={regiao} className="mb-8">
          <h2 className="mb-3 text-lg font-semibold text-blue-400">{regiao}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ufs.map((sigla) => {
              const cands = porEstado[sigla] || [];
              return (
                <div key={sigla} className="card-custom">
                  <div className="flex items-center justify-between border-b px-4 py-2" style={{ borderColor: 'var(--border)' }}>
                    <span className="font-bold" style={{ color: 'var(--text)' }}>{sigla}</span>
                    <span style={{ color: 'var(--muted)' }}>{ESTADOS[sigla]}</span>
                  </div>
                  <div className="p-3">
                    {cands.length === 0 && <p style={{ color: 'var(--muted)' }}>Sem dados</p>}
                    {cands.map((c) => (
                      <div key={c.id} className={`mb-2 flex items-center justify-between rounded p-2`} style={{ backgroundColor: c.eleito ? 'rgba(34,197,94,0.1)' : 'transparent' }}>
                        <div>
                          <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                            {c.nome.split(' ').slice(0, 2).join(' ')}
                          </span>
                          <span className="ml-1 partido-badge text-xs">{c.partido?.sigla}</span>
                          {c.eleito && <span className="ml-1 text-green-500 text-xs">✓</span>}
                        </div>
                        <Link href={`/candidato/${c.id}`} className="btn-outline text-xs py-1">Ver</Link>
                      </div>
                    ))}
                  </div>
                  <div className="border-t p-2 text-center" style={{ borderColor: 'var(--border)' }}>
                    <Link href={`/estado/${sigla}`} className="text-xs text-blue-400 hover:text-blue-300">
                      Ver estado →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
