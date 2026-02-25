import { useState, useCallback, useEffect } from "preact/hooks";

const STORAGE_KEY = "bounty-generator-pirates";

export interface StoredPirate {
  id: string;
  name: string;
  avatarUrl: string;
  bounty: number;
  createdAt: number;
  wantedReason?: string;
}

function loadFromStorage(): StoredPirate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (p): p is StoredPirate =>
        p != null &&
        typeof p === "object" &&
        typeof (p as StoredPirate).id === "string" &&
        typeof (p as StoredPirate).name === "string" &&
        typeof (p as StoredPirate).avatarUrl === "string" &&
        typeof (p as StoredPirate).bounty === "number" &&
        typeof (p as StoredPirate).createdAt === "number"
    ).map((p) => ({
      ...p,
      wantedReason: typeof (p as StoredPirate).wantedReason === "string" ? (p as StoredPirate).wantedReason : undefined,
    }));
  } catch {
    return [];
  }
}

function saveToStorage(list: StoredPirate[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export function useLocalStorage() {
  const [pirates, setPirates] = useState<StoredPirate[]>(() => loadFromStorage());

  useEffect(() => {
    saveToStorage(pirates);
  }, [pirates]);

  const addPirate = useCallback((pirate: Omit<StoredPirate, "id" | "createdAt">) => {
    const entry: StoredPirate = {
      ...pirate,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setPirates((prev) => [entry, ...prev]);
  }, []);

  const removePirate = useCallback((id: string) => {
    setPirates((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return { pirates, addPirate, removePirate };
}
