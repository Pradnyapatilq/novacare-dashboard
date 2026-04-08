import { createActor } from "@/backend";
import type { BedStats } from "@/types/emergency";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useBedStats() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<BedStats>({
    queryKey: ["bedStats"],
    queryFn: async () => {
      if (!actor) {
        return { total: 0n, available: 0n, activeEmergencies: 0n };
      }
      const raw = await (
        actor as unknown as {
          getBedStats: () => Promise<Record<string, bigint>>;
        }
      ).getBedStats();
      return {
        total: raw.total ?? 0n,
        available: raw.available ?? 0n,
        activeEmergencies: raw.activeEmergencies ?? 0n,
      } as BedStats;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}
