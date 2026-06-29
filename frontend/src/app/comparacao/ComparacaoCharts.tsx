'use client';

import { useEffect, useState } from 'react';
import { Radar, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, RadialLinearScale, PointElement, LineElement, BarElement,
  CategoryScale, LinearScale, Tooltip, Legend, Filler,
} from 'chart.js';
import { Candidato } from '../types';

ChartJS.register(
  RadialLinearScale, PointElement, LineElement, BarElement,
  CategoryScale, LinearScale, Tooltip, Legend, Filler,
);

export default function ComparacaoCharts({ candidatos }: { candidatos: Candidato[] }) {
  const [textColor, setTextColor] = useState('#e6edf3');
  const [gridColor, setGridColor] = useState('#30363d');
  const [labelColor, setLabelColor] = useState('#8b949e');

  useEffect(() => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    setTextColor(isLight ? '#1f2328' : '#e6edf3');
    setGridColor(isLight ? '#d0d7de' : '#30363d');
    setLabelColor(isLight ? '#656d76' : '#8b949e');
  }, []);

  const cores = ['#0d6efd', '#dc3545', '#198754', '#ffc107'];
  const nomes = candidatos.map((c) => c.nome.split(' ').slice(0, 2).join(' '));

  const cumpridas = (c: Candidato) => c.promessas?.filter((p) => p.cumprida).length || 0;

  const radarData = {
    labels: ['Projetos', 'Promessas', 'Promessas Cumpridas', 'Faltas', 'Salário (R$ mil)'],
    datasets: candidatos.map((c, i) => ({
      label: nomes[i],
      data: [
        c.projetos?.length || 0,
        c.promessas?.length || 0,
        cumpridas(c),
        c.faltas?.length || 0,
        c.salarioBruto / 1000,
      ],
      backgroundColor: cores[i] + '33',
      borderColor: cores[i],
      borderWidth: 2,
      pointBackgroundColor: cores[i],
    })),
  };

  const barData = {
    labels: nomes,
    datasets: [
      {
        label: 'Cumpridas',
        data: candidatos.map((c) => cumpridas(c)),
        backgroundColor: '#198754',
      },
      {
        label: 'Não Cumpridas',
        data: candidatos.map((c) => (c.promessas?.length || 0) - cumpridas(c)),
        backgroundColor: '#dc3545',
      },
    ],
  };

  const radarOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' as const, labels: { color: textColor } },
    },
    scales: {
      r: {
        beginAtZero: true,
        grid: { color: gridColor },
        pointLabels: { color: labelColor },
        ticks: { color: labelColor, backdropColor: 'transparent' },
      },
    },
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const, labels: { color: textColor } },
    },
    scales: {
      x: { stacked: true, ticks: { color: labelColor } },
      y: { stacked: true, beginAtZero: true, ticks: { color: labelColor } },
    },
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h4 className="mb-3 text-sm font-semibold" style={{ color: 'var(--text)' }}>Comparação Geral (Radar)</h4>
        <Radar data={radarData} options={radarOptions} />
      </div>
      <div>
        <h4 className="mb-3 text-sm font-semibold" style={{ color: 'var(--text)' }}>Promessas</h4>
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
}
