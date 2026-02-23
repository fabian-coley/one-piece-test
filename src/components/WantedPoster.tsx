import type { BountyPosterData } from "../types/bounty";

type WantedPosterProps = BountyPosterData & {
  /** Si true, muestra versión compacta para el ranking */
  compact?: boolean;
};

function formatBounty(value: number | string): string {
  if (typeof value === "string") return value;
  return value.toLocaleString("es-ES") + " Berry";
}

export function WantedPoster({
  name,
  avatarUrl,
  bounty,
  compact = false,
}: WantedPosterProps) {
  const bountyText = formatBounty(bounty);

  if (compact) {
    return (
      <article class="bounty-ranking-card bounty-poster-frame" style={{ padding: "8px" }}>
        <div class="bounty-poster-inner bounty-paper-texture" style={{ padding: "0.75rem" }}>
          <div
            class="bounty-poster-photo-wrap"
            style={{ width: "64px", height: "64px", margin: "0 auto 0.5rem", aspectRatio: "1" }}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt="" />
            ) : (
              <span style={{ fontSize: "1.5rem" }}>☠</span>
            )}
          </div>
          <p class="bounty-poster-name" style={{ fontSize: "0.95rem", margin: "0.25rem 0" }}>
            {name || "???"}
          </p>
          <p class="bounty-poster-reward" style={{ fontSize: "0.9rem", margin: 0 }}>
            {bountyText}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article class="bounty-poster-frame" style={{ maxWidth: "280px" }}>
<div class="bounty-poster-inner bounty-paper-texture">
      <h2 class="bounty-poster-title">Wanted</h2>
        <p class="bounty-poster-title" style={{ fontSize: "0.65em", letterSpacing: "0.1em", margin: 0 }}>
          Dead or Alive
        </p>
        <div class="bounty-poster-photo-wrap">
          {avatarUrl ? (
            <img src={avatarUrl} alt="" />
          ) : (
            <span style={{ fontSize: "3rem", color: "var(--bounty-sepia)" }}>☠</span>
          )}
        </div>
        <p class="bounty-poster-name">{name || "???"}</p>
        <p class="bounty-poster-reward">{bountyText}</p>
        <div class="bounty-wax-seal" aria-hidden="true" />
      </div>
    </article>
  );
}
