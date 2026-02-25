import { useState, useEffect } from "preact/hooks";
import type { BountyPosterData } from "../types/bounty";
import { posterIcons } from "../assets/iconos-c";
import { getWantedReasonForName } from "../data/wantedReasons";

type WantedPosterProps = BountyPosterData & {
  /** Si true, muestra versión compacta para el ranking */
  compact?: boolean;
  /** Motivo de búsqueda (asignado al crear el cartel, aleatorio). Si no viene, se deriva del nombre para datos antiguos. */
  wantedReason?: string;
};

function formatBounty(value: number | string): string {
  if (typeof value === "string") return value;
  return value.toLocaleString("es-ES") + " Berry";
}

export function WantedPoster({
  name,
  avatarUrl,
  bounty,
  wantedReason,
  compact = false,
}: WantedPosterProps) {
  const bountyText = formatBounty(bounty);
  const reasonText = wantedReason ?? getWantedReasonForName(name || "???");
  const [iconIndex, setIconIndex] = useState(0);
  const icons = posterIcons.length > 0 ? posterIcons : [];

  useEffect(() => {
    if (avatarUrl || icons.length <= 1) return;
    const id = setInterval(() => {
      setIconIndex((i) => (i + 1) % icons.length);
    }, 1500);
    return () => clearInterval(id);
  }, [avatarUrl, icons.length]);

  if (compact) {
    return (
      <article class="bounty-ranking-card bounty-poster-frame bounty-poster-frame--compact">
        <div class="bounty-poster-inner bounty-paper-texture bounty-poster-inner--compact">
          <h2 class="bounty-poster-title bounty-poster-title--compact">Wanted</h2>
          <p class="bounty-poster-title bounty-poster-title--compact" style={{ fontSize: "0.75em", letterSpacing: "0.1em", margin: 0 }}>
            Dead or Alive?
          </p>
          <div class="bounty-poster-photo-wrap bounty-poster-photo-wrap--compact">
            {avatarUrl ? (
              <img src={avatarUrl} alt="" />
            ) : icons[iconIndex % icons.length] ? (
              <img src={icons[iconIndex % icons.length]} alt="" class="bounty-poster-placeholder-icon" />
            ) : (
              <span class="bounty-poster-photo-placeholder-fallback">☠</span>
            )}
          </div>
          <p class="bounty-poster-name bounty-poster-name--compact">{name || "???"}</p>
          <p class="bounty-poster-reason bounty-poster-reason--compact">{reasonText}</p>
          <p class="bounty-poster-reward bounty-poster-reward--compact">{bountyText}</p>
          <p class="bounty-poster-marine bounty-poster-marine--compact" aria-hidden="true">MARINE</p>
        </div>
      </article>
    );
  }

  return (
    <article class="bounty-poster-frame" style={{ width: "100%", minWidth: "320px", maxWidth: "600px" }}>
<div class="bounty-poster-inner bounty-paper-texture">
      <h2 class="bounty-poster-title">Wanted</h2>
        <p class="bounty-poster-title" style={{ fontSize: "0.75em", letterSpacing: "0.1em", margin: 0 }}>
          Dead or Alive?
        </p>
        <div class="bounty-poster-photo-wrap">
          {avatarUrl ? (
            <img src={avatarUrl} alt="" />
          ) : icons[iconIndex % icons.length] ? (
            <img src={icons[iconIndex % icons.length]} alt="" class="bounty-poster-placeholder-icon bounty-poster-placeholder-icon--full" />
          ) : (
            <span style={{ fontSize: "3.75rem", color: "var(--bounty-sepia)" }}>☠</span>
          )}
        </div>
        <p class="bounty-poster-name">{name || "???"}</p>
        <p class="bounty-poster-reward">{bountyText}</p>
        <p class="bounty-poster-marine" aria-hidden="true">MARINE</p>
      </div>
    </article>
  );
}
