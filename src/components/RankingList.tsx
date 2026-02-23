import type { Pirate } from "../types/bounty";
import { WantedPoster } from "./WantedPoster";

type RankingListProps = {
  pirates: Pirate[];
};

export function RankingList({ pirates }: RankingListProps) {
  const sorted = [...pirates].sort((a, b) => b.bounty - a.bounty);

  if (sorted.length === 0) {
    return (
      <p
        style={{
          fontFamily: "var(--font-body)",
          color: "var(--bounty-sepia)",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        Aún no hay piratas en el ranking. Crea tu primer cartel de búsqueda.
      </p>
    );
  }

  return (
    <div class="bounty-ranking-grid" role="list">
      {sorted.map((p) => (
        <div key={p.id} role="listitem">
          <WantedPoster
            name={p.name}
            avatarUrl={p.avatarUrl}
            bounty={p.bounty}
            compact
          />
        </div>
      ))}
    </div>
  );
}
