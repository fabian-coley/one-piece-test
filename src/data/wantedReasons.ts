/**
 * Motivos de búsqueda para los carteles — estilo One Piece.
 * Se elige uno por pirata (según el nombre) para mantener consistencia.
 */
export const WANTED_REASONS = [
  "Se busca por atacar un barco de la Marina.",
  "Se busca por robar el mapa de un tesoro del Rey de los Piratas.",
  "Se busca por invadir Enies Lobby.",
  "Se busca por derrotar a un Shichibukai.",
  "Se busca por declarar la guerra al Gobierno Mundial.",
  "Se busca por liberar prisioneros de Impel Down.",
  "Se busca por poseer una Fruta del Diablo sin autorización.",
  "Se busca por saquear una isla bajo protección de la Marina.",
  "Se busca por formar parte de la tripulación de un Yonko.",
  "Se busca por descubrir los secretos de los Poneglyphs.",
  "Se busca por provocar un motín en Loguetown.",
  "Se busca por robar un Barco de Guerra.",
  "Se busca por insultar a un Celestial Dragon.",
  "Se busca por cruzar la Calm Belt sin permiso.",
] as const;

export type WantedReason = (typeof WANTED_REASONS)[number];

/** Devuelve un motivo de búsqueda aleatorio (para asignar al crear un nuevo cartel). */
export function getRandomWantedReason(): WantedReason {
  const index = Math.floor(Math.random() * WANTED_REASONS.length);
  return WANTED_REASONS[index];
}

/** Devuelve un motivo de búsqueda estable para un nombre (mismo nombre → mismo motivo). Fallback para datos antiguos sin motivo guardado. */
export function getWantedReasonForName(name: string): WantedReason {
  const sum = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const index = Math.abs(sum) % WANTED_REASONS.length;
  return WANTED_REASONS[index];
}
