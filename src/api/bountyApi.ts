/**
 * Cliente de la API del backend Bounty (Dart Shelf + CouchDB).
 * Usa VITE_API_URL o por defecto http://localhost:8080.
 */

import type { Pirate } from "../types/bounty";

const getBaseUrl = (): string =>
  typeof import.meta.env !== "undefined" && import.meta.env?.VITE_API_URL
    ? String(import.meta.env.VITE_API_URL).replace(/\/$/, "")
    : "http://localhost:8080";

export type CreatePirateBody = Omit<Pirate, "id" | "createdAt">;

/** GET /api/pirates */
export async function getPirates(): Promise<Pirate[]> {
  const res = await fetch(`${getBaseUrl()}/api/pirates`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`getPirates: ${res.status} ${res.statusText}`);
  const data = (await res.json()) as unknown;
  if (!Array.isArray(data)) return [];
  return data.map(normalizePirate);
}

/** GET /api/pirates/:id */
export async function getPirate(id: string): Promise<Pirate | null> {
  const res = await fetch(`${getBaseUrl()}/api/pirates/${encodeURIComponent(id)}`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`getPirate: ${res.status} ${res.statusText}`);
  const data = (await res.json()) as unknown;
  return normalizePirate(data as Record<string, unknown>);
}

/** POST /api/pirates */
export async function createPirate(body: CreatePirateBody): Promise<Pirate> {
  const res = await fetch(`${getBaseUrl()}/api/pirates`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`createPirate: ${res.status} ${res.statusText}`);
  const data = (await res.json()) as unknown;
  return normalizePirate(data as Record<string, unknown>);
}

/** DELETE /api/pirates/:id */
export async function deletePirate(id: string): Promise<void> {
  const res = await fetch(`${getBaseUrl()}/api/pirates/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (res.status === 404) return;
  if (!res.ok) throw new Error(`deletePirate: ${res.status} ${res.statusText}`);
}

/** GET /api/health */
export async function healthCheck(): Promise<{ status: string }> {
  const res = await fetch(`${getBaseUrl()}/api/health`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`health: ${res.status}`);
  return (await res.json()) as { status: string };
}

function normalizePirate(raw: Record<string, unknown>): Pirate {
  return {
    id: String(raw.id ?? raw._id ?? ""),
    name: String(raw.name ?? ""),
    avatarUrl: String(raw.avatarUrl ?? ""),
    bounty: typeof raw.bounty === "number" ? raw.bounty : Number(raw.bounty) || 0,
    createdAt: typeof raw.createdAt === "number" ? raw.createdAt : Number(raw.createdAt) || 0,
    wantedReason:
      typeof raw.wantedReason === "string" && raw.wantedReason
        ? raw.wantedReason
        : undefined,
  };
}
