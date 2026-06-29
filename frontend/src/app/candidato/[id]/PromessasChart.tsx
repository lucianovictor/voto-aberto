'use client';

import { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Promessa } from '../../types';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PromessasChart({ promessas }: { promessas: Promessa[] }) {
  const [textColor, setTextColor] = useState('#e6edf3');

  useEffect(() => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    setTextColor(isLight ? '#1f2328' : '#e6edf3');
  }, []);

  const cumpridas = promessas.filter((p) => p.cumprida).length;
  const naoCumpridas = promessas.filter((p) => !p.cumprida).length;

  const data = {
    labels: ['Cumpridas', 'Não Cumpridas'],
    datasets: [{
      data: [cumpridas, naoCumpridas],
      backgroundColor: ['#198754', '#dc3545'],
      borderColor: ['#157347', '#b02a37'],
      borderWidth: 1,
    }],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: { color: textColor },
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}
