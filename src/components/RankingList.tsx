import { useState } from "preact/hooks";
import type { Pirate } from "../types/bounty";
import { WantedPoster } from "./WantedPoster";

const messageStyle = {
  fontFamily: "var(--font-body)",
  fontSize: "1.25rem",
  color: "var(--text-on-wood-secondary)",
  textAlign: "center" as const,
  padding: "2rem",
  textShadow: "0 1px 2px rgba(0,0,0,0.3)",
};

type RankingListProps = {
  pirates: Pirate[];
  loading?: boolean;
  error?: string | null;
  onRemove?: (id: string) => Promise<void>;
  onRetry?: () => Promise<void>;
};

export function RankingList({
  pirates,
  loading = false,
  error = null,
  onRemove,
  onRetry,
}: RankingListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);

  const sorted = [...pirates].sort((a, b) => b.bounty - a.bounty);

  const handleRemove = async (id: string) => {
    if (!onRemove) return;
    setDeletingId(id);
    try {
      await onRemove(id);
    } finally {
      setDeletingId(null);
    }
  };

  const handleRetry = async () => {
    if (!onRetry) return;
    setRetrying(true);
    try {
      await onRetry();
    } finally {
      setRetrying(false);
    }
  };

  if (loading && pirates.length === 0) {
    return (
      <p style={messageStyle}>
        Cargando ranking…
      </p>
    );
  }

  if (error && pirates.length === 0) {
    return (
      <div style={{ ...messageStyle, display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
        <span>No se pudo cargar el ranking: {error}</span>
        {onRetry && (
          <button
            type="button"
            class="bounty-form-input bounty-form-submit"
            onClick={handleRetry}
            disabled={retrying}
            style={{ maxWidth: "12rem" }}
          >
            {retrying ? "Reintentando…" : "Reintentar"}
          </button>
        )}
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <p style={messageStyle}>
        Aún no hay piratas en el ranking. Crea tu primer cartel de búsqueda.
      </p>
    );
  }

  return (
    <div class="bounty-ranking-grid" role="list">
      {sorted.map((p) => (
        <div key={p.id} role="listitem" class="bounty-ranking-card-wrap">
          <WantedPoster
            name={p.name}
            avatarUrl={p.avatarUrl}
            bounty={p.bounty}
            wantedReason={p.wantedReason}
            compact
          />
          {onRemove && (
            <button
              type="button"
              class="bounty-ranking-remove"
              onClick={() => handleRemove(p.id)}
              disabled={deletingId === p.id}
              aria-label={`Eliminar a ${p.name}`}
              title="Eliminar del ranking"
            >
              {deletingId === p.id ? "…" : "Eliminar"}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
