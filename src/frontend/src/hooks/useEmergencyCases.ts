import { createActor } from "@/backend";
import type {
  BloodGroup,
  CaseStatus,
  Condition,
  EmergencyCase,
} from "@/types/emergency";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

function mapCase(raw: Record<string, unknown>): EmergencyCase {
  const statusKey = Object.keys(raw.status as object)[0] as string;
  const bgKey = Object.keys(raw.bloodGroup as object)[0] as string;
  const condKey = Object.keys(raw.condition as object)[0] as string;

  return {
    id: raw.id as bigint,
    patientName: raw.patientName as string,
    bloodGroup: bgKey as BloodGroup,
    condition: condKey as Condition,
    distanceKm: raw.distanceKm as number,
    reason: raw.reason as string,
    status: statusKey as CaseStatus,
    createdAt: raw.createdAt as bigint,
  };
}

export function useEmergencyCases() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<EmergencyCase[]>({
    queryKey: ["emergencyCases", "active"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await (
        actor as unknown as { getActiveCases: () => Promise<unknown[]> }
      ).getActiveCases();
      return results.map((r) => mapCase(r as Record<string, unknown>));
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

export function useAllCases() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<EmergencyCase[]>({
    queryKey: ["emergencyCases", "all"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await (
        actor as unknown as { getAllCases: () => Promise<unknown[]> }
      ).getAllCases();
      return results.map((r) => mapCase(r as Record<string, unknown>));
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}
