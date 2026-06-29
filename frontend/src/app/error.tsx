'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="card-custom max-w-md p-8 text-center">
        <div className="mb-4 text-4xl">⚠️</div>
        <h2 className="mb-2 text-xl font-bold" style={{ color: 'var(--text)' }}>Algo deu errado</h2>
        <p className="mb-6 text-sm" style={{ color: 'var(--muted)' }}>
          {error.message || 'Não foi possível carregar esta página.'}
        </p>
        <button
          onClick={reset}
          className="btn-primary"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}
