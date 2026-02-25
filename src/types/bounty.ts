/**
 * Tipos para el Bounty Generator (solo frontend).
 * La recompensa automática por actividad vendrá del backend más adelante.
 */

/** Entrada de pirata en el ranking (persistida en localStorage). */
export interface Pirate {
  id: string;
  name: string;
  avatarUrl: string; // base64 o URL
  bounty: number; // en berries
  createdAt: number;
  /** Motivo de búsqueda asignado al crear el cartel (aleatorio). */
  wantedReason?: string;
}

/** Datos necesarios para renderizar un cartel de búsqueda. */
export interface BountyPosterData {
  name: string;
  avatarUrl: string;
  bounty: number | string; // number en berries o "???" para placeholder
}
