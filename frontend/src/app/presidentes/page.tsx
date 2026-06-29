import Link from 'next/link';
import { Candidato } from '../types';
import SafeImage from '@/components/SafeImage';

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function getData(): Promise<Candidato[]> {
  try {
    const res = await fetch(`${API_URL}/api/candidatos?cargo=1`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  return [];
}

export default async function PresidentesPage() {
  const candidatos = await getData();

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold" style={{ color: 'var(--text)' }}>
        Candidatos à Presidência
      </h1>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b text-xs uppercase" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            <tr>
              <th className="px-4 py-3">Foto</th>
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">Partido</th>
              <th className="px-4 py-3">Salário Bruto</th>
              <th className="px-4 py-3">Salário Líquido</th>
              <th className="px-4 py-3 text-center">Projetos</th>
              <th className="px-4 py-3 text-center">Promessas</th>
              <th className="px-4 py-3 text-center">Faltas</th>
              <th className="px-4 py-3 text-right">Votos</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {candidatos.map((c) => (
              <tr key={c.id} className="border-b" style={{ borderColor: 'var(--border)' }}>
                <td className="px-4 py-3">
                  <SafeImage
                    src={c.fotoUrl}
                    alt={c.nome}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                </td>
                <td className="px-4 py-3 font-medium" style={{ color: 'var(--text)' }}>
                  {c.nome}
                  {c.eleito && <span className="ml-2 badge bg-green-600 text-white">Eleito</span>}
                </td>
                <td className="px-4 py-3">
                  <span className="partido-badge">{c.partido?.sigla}</span>
                  <span className="ml-1 text-xs" style={{ color: 'var(--muted)' }}>{c.partido?.nome}</span>
                </td>
                <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>R$ {c.salarioBruto.toFixed(2)}</td>
                <td className="px-4 py-3" style={{ color: 'var(--text-secondary)' }}>R$ {c.salarioLiquido.toFixed(2)}</td>
                <td className="px-4 py-3 text-center">
                  <span className="badge bg-blue-600">{c.projetos?.length || 0}</span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="badge bg-yellow-600">{c.promessas?.length || 0}</span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="badge bg-red-600">{c.faltas?.length || 0}</span>
                </td>
                <td className="px-4 py-3 text-right" style={{ color: 'var(--text-secondary)' }}>{c.votosRecebidos?.toLocaleString('pt-BR')}</td>
                <td className="px-4 py-3">
                  <Link href={`/candidato/${c.id}`} className="btn-outline text-xs py-1" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>Ver</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
