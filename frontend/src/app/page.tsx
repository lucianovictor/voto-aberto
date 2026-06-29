import Link from 'next/link';
import { Candidato } from './types';
import SafeImage from '@/components/SafeImage';

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function getPresidentes(): Promise<Candidato[]> {
  try {
    const res = await fetch(`${API_URL}/api/presidentes`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return [];
}

async function getGovernadores(): Promise<Candidato[]> {
  try {
    const res = await fetch(`${API_URL}/api/governadores`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return [];
}

export default async function Home() {
  const [presidentes, governadores] = await Promise.all([getPresidentes(), getGovernadores()]);

  return (
    <>
      <section className="mb-10 rounded-xl bg-gradient-to-br from-blue-600/5 to-transparent px-4 py-12 text-center">
        <h1 className="text-4xl font-bold" style={{ color: 'var(--text)' }}>
          <span className="text-blue-500">Voto Aberto</span>
        </h1>
        <p className="mt-3 text-lg" style={{ color: 'var(--muted)' }}>
          Transparência política: acompanhe o que seus representantes fizeram e deixaram de fazer
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/presidentes" className="btn-primary">
            Presidentes
          </Link>
          <Link href="/governadores" className="btn-outline" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
            Governadores
          </Link>
          <Link href="/deputados" className="btn-outline border-green-600 text-green-400 hover:bg-green-600/20">
            Deputados
          </Link>
          <Link href="/comparacao" className="btn-outline border-blue-600 text-blue-400 hover:bg-blue-600/20">
            Comparar
          </Link>
        </div>
      </section>

      <div className="mb-10 grid gap-4 md:grid-cols-3">
        {[
          { icon: '📋', title: 'Projetos', desc: 'Projetos propostos, realizados ou ignorados' },
          { icon: '💰', title: 'Salários', desc: 'Salários brutos e líquidos dos dados públicos' },
          { icon: '❌', title: 'Faltas', desc: 'Registro de faltas em sessões' },
        ].map((item) => (
          <div key={item.title} className="card-custom p-6 text-center">
            <div className="text-3xl">{item.icon}</div>
            <h3 className="mt-2 font-semibold" style={{ color: 'var(--text)' }}>{item.title}</h3>
            <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>{item.desc}</p>
          </div>
        ))}
      </div>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-bold" style={{ color: 'var(--text)' }}>
          Candidatos à Presidência
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {presidentes.map((p: Candidato) => (
            <div key={p.id} className={`candidato-card ${p.eleito ? 'eleito' : ''}`}>
              <div className="text-center">
                <SafeImage
                  src={p.fotoUrl}
                  alt={p.nome}
                  className="mx-auto mb-2 h-20 w-20 rounded-full object-cover"
                />
                <span className="partido-badge">{p.partido?.sigla}</span>
                <h3 className="mt-2 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                  {p.nome.split(' ').slice(0, 2).join(' ')}
                </h3>
                {p.eleito && <span className="badge mt-1 bg-green-600 text-white text-xs">Eleito</span>}
                <div className="mt-3">
                  <Link href={`/candidato/${p.id}`} className="btn-outline text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>Perfil</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold" style={{ color: 'var(--text)' }}>Governadores por Estado</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {governadores.map((g: Candidato) => (
            <div key={g.id} className={`candidato-card p-3 ${g.eleito ? 'eleito' : ''}`}>
              <div className="text-center">
                <SafeImage
                  src={g.fotoUrl}
                  alt={g.nome}
                  className="mx-auto mb-1 h-14 w-14 rounded-full object-cover"
                />
                <span className="partido-badge text-xs">{g.partido?.sigla}</span>
                <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--text)' }}>{g.nome.split(' ').slice(0, 2).join(' ')}</p>
                <span className="badge mt-1 text-xs" style={{ backgroundColor: 'var(--border)', color: 'var(--muted)' }}>{g.estado}</span>
                <div className="mt-2">
                  <Link href={`/candidato/${g.id}`} className="btn-outline text-xs py-1" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>Perfil</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
