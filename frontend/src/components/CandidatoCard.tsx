import Link from 'next/link';
import SafeImage from '@/components/SafeImage';

interface Props {
  id: number;
  nome: string;
  partido: string;
  estado?: string;
  eleito: boolean;
  cargo: string;
  fotoUrl?: string;
}

export default function CandidatoCard({ id, nome, partido, estado, eleito, cargo, fotoUrl }: Props) {
  const nomeCurto = nome.split(' ').slice(0, 2).join(' ');
  return (
    <div className={`candidato-card ${eleito ? 'eleito' : ''}`}>
      <div className="text-center">
        <SafeImage
          src={fotoUrl || ''}
          alt={nome}
          className="mx-auto mb-2 h-20 w-20 rounded-full object-cover"
        />
        <span className="partido-badge">{partido}</span>
        <h3 className="mt-2 text-sm font-semibold" style={{ color: 'var(--text)' }}>{nomeCurto}</h3>
        {estado && <p className="text-xs" style={{ color: 'var(--muted)' }}>{estado}</p>}
        {eleito && (
          <span className="badge mt-1 bg-green-600 text-white text-xs">
            Eleito
          </span>
        )}
        <div className="mt-3">
          <Link href={`/candidato/${id}`} className="btn-outline text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
            Perfil
          </Link>
        </div>
      </div>
    </div>
  );
}
