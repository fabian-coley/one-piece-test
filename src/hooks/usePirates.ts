import { useState, useCallback, useEffect } from "preact/hooks";
import {
  getPirates,
  createPirate,
  deletePirate,
  type CreatePirateBody,
} from "../api/bountyApi";
import type { Pirate } from "../types/bounty";

export type UsePiratesResult = {
  pirates: Pirate[];
  loading: boolean;
  error: string | null;
  addPirate: (pirate: CreatePirateBody) => Promise<void>;
  removePirate: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
};

export function usePirates(): UsePiratesResult {
  const [pirates, setPirates] = useState<Pirate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getPirates();
      setPirates(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setPirates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addPirate = useCallback(async (pirate: CreatePirateBody) => {
    setError(null);
    try {
      const created = await createPirate(pirate);
      setPirates((prev) => [created, ...prev]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      throw e;
    }
  }, []);

  const removePirate = useCallback(async (id: string) => {
    setError(null);
    try {
      await deletePirate(id);
      setPirates((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      throw e;
    }
  }, []);

  return { pirates, loading, error, addPirate, removePirate, refresh };
}
