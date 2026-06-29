'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense, useCallback } from 'react';
import Link from 'next/link';
import { Candidato } from '../types';
import ComparacaoCharts from './ComparacaoCharts';
import SafeImage from '@/components/SafeImage';

function ComparacaoContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [todos, setTodos] = useState<Candidato[]>([]);
  const [selecionados, setSelecionados] = useState<Candidato[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [cargoId, setCargoId] = useState(1);

  const idsParam = searchParams.getAll('ids').map(Number).filter(Boolean);
  const cargoParam = Number(searchParams.get('cargo')) || 1;

  useEffect(() => {
    setCargoId(cargoParam);
    setSelectedIds(idsParam);
    fetch(`/api/candidatos?cargo=${cargoParam}`)
      .then((r) => r.json())
      .then((data) => setTodos(data))
      .catch(() => {});
  }, [cargoParam]);

  useEffect(() => {
    if (selectedIds.length > 0 && todos.length > 0) {
      setSelecionados(todos.filter((c) => selectedIds.includes(c.id)));
    } else {
      setSelecionados([]);
    }
  }, [selectedIds, todos]);

  const toggleCandidato = useCallback((id: number) => {
    setSelectedIds(prev => {
      let newIds: number[];
      if (prev.includes(id)) {
        newIds = prev.filter(i => i !== id);
      } else {
        if (prev.length >= 4) return prev;
        newIds = [...prev, id];
      }
      return newIds;
    });
  }, []);

  const trocarCargo = (cargo: number) => {
    setCargoId(cargo);
    setSelectedIds([]);
    setSelecionados([]);
    router.push(`/comparacao?cargo=${cargo}`);
  };

  const cumpridas = (c: Candidato) => c.promessas?.filter((p) => p.cumprida).length || 0;

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold" style={{ color: 'var(--text)' }}>Comparar Candidatos</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card-custom p-4">
          <div className="mb-3 flex gap-2">
            <button onClick={() => trocarCargo(1)} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${cargoId === 1 ? 'bg-blue-600 text-white' : 'border text-gray-300 hover:bg-[#30363d]'}`} style={{ borderColor: cargoId !== 1 ? 'var(--border)' : undefined }}>
              Presidentes
            </button>
            <button onClick={() => trocarCargo(2)} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${cargoId === 2 ? 'bg-blue-600 text-white' : 'border text-gray-300 hover:bg-[#30363d]'}`} style={{ borderColor: cargoId !== 2 ? 'var(--border)' : undefined }}>
              Governadores
            </button>
          </div>
          <p className="mb-2 text-sm" style={{ color: 'var(--muted)' }}>Selecione até 4 candidatos:</p>
          <div className="max-h-80 overflow-y-auto space-y-1">
            {todos.map((c) => (
              <label key={c.id} className="flex cursor-pointer items-center gap-2 rounded p-1.5" style={{ backgroundColor: selectedIds.includes(c.id) ? 'var(--hover)' : undefined }}>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(c.id)}
                  onChange={() => toggleCandidato(c.id)}
                  className="accent-blue-600"
                />
                {c.fotoUrl && (
                  <img src={c.fotoUrl} alt="" className="h-6 w-6 rounded-full object-cover" />
                )}
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{c.nome.split(' ').slice(0, 2).join(' ')}</span>
                <span className="partido-badge text-xs">{c.partido?.sigla}</span>
                {c.estado && <span className="text-xs" style={{ color: 'var(--muted)' }}>{c.estado}</span>}
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {selecionados.length >= 2 && (
            <div className="card-custom p-4">
              <ComparacaoCharts candidatos={selecionados} />
            </div>
          )}
        </div>
      </div>

      {selecionados.length > 1 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b text-xs" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
              <tr>
                <th className="px-4 py-3">Indicador</th>
                {selecionados.map((c) => (
                  <th key={c.id} className="px-4 py-3 text-center">
                    {c.nome.split(' ').slice(0, 2).join(' ')}
                    <span className="ml-1 partido-badge text-xs">{c.partido?.sigla}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Partido', value: (c: Candidato) => c.partido?.nome },
                { label: 'Cargo', value: (c: Candidato) => c.cargo?.nome },
                ...(selecionados[0]?.cargoId === 2 ? [{ label: 'Estado', value: (c: Candidato) => c.estado }] : []),
                { label: 'Salário Bruto', value: (c: Candidato) => `R$ ${c.salarioBruto.toFixed(2)}` },
                { label: 'Salário Líquido', value: (c: Candidato) => `R$ ${c.salarioLiquido.toFixed(2)}` },
                { label: 'Projetos', value: (c: Candidato) => String(c.projetos?.length || 0) },
                { label: 'Promessas', value: (c: Candidato) => String(c.promessas?.length || 0) },
                {
                  label: 'Promessas Cumpridas',
                  value: (c: Candidato) => {
                    const total = c.promessas?.length || 0;
                    const cumpr = cumpridas(c);
                    return `${cumpr}${total > 0 ? ` (${Math.round((cumpr / total) * 100)}%)` : ''}`;
                  },
                },
                { label: 'Faltas', value: (c: Candidato) => String(c.faltas?.length || 0) },
                ...(selecionados[0]?.votosRecebidos > 0
                  ? [{ label: 'Votos', value: (c: Candidato) => c.votosRecebidos?.toLocaleString('pt-BR') || '0' }]
                  : []),
                {
                  label: 'Eleito',
                  value: (c: Candidato) => c.eleito ? 'Sim' : 'Não',
                },
              ].map((row) => (
                <tr key={row.label} className="border-b" style={{ borderColor: 'var(--border)' }}>
                  <td className="px-4 py-3 font-medium" style={{ color: 'var(--text)' }}>{row.label}</td>
                  {selecionados.map((c) => (
                    <td key={c.id} className="px-4 py-3 text-center" style={{ color: 'var(--text-secondary)' }}>{row.value(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selecionados.length === 0 && (
        <div className="mt-6 card-custom p-6 text-center" style={{ color: 'var(--muted)' }}>
          Selecione pelo menos 2 candidatos para comparar.
        </div>
      )}

      {selecionados.length === 1 && (
        <div className="mt-6 card-custom p-6 text-center" style={{ color: 'var(--muted)' }}>
          Selecione mais um candidato para comparar.
        </div>
      )}
    </>
  );
}

export default function ComparacaoPage() {
  return (
    <Suspense fallback={<div className="text-center py-10" style={{ color: 'var(--muted)' }}>Carregando...</div>}>
      <ComparacaoContent />
    </Suspense>
  );
}
