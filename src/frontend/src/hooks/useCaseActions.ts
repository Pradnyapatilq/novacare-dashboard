import { createActor } from "@/backend";
import type { AddCaseRequest, CaseId } from "@/types/emergency";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type ActorWithMethods = {
  acceptCase: (id: bigint) => Promise<boolean>;
  rejectCase: (id: bigint) => Promise<boolean>;
  addCase: (req: Record<string, unknown>) => Promise<bigint>;
  addCaseFromQR: (req: Record<string, unknown>) => Promise<bigint>;
};

function toVariant(key: string): Record<string, null> {
  return { [key]: null };
}

function toAddCasePayload(req: AddCaseRequest): Record<string, unknown> {
  return {
    patientName: req.patientName,
    bloodGroup: toVariant(req.bloodGroup),
    condition: toVariant(req.condition),
    distanceKm: req.distanceKm,
    reason: req.reason,
  };
}

export function useAcceptCase() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, CaseId>({
    mutationFn: async (id: CaseId) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as ActorWithMethods).acceptCase(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["emergencyCases"] });
      queryClient.invalidateQueries({ queryKey: ["bedStats"] });
    },
  });
}

export function useRejectCase() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, CaseId>({
    mutationFn: async (id: CaseId) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as ActorWithMethods).rejectCase(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["emergencyCases"] });
      queryClient.invalidateQueries({ queryKey: ["bedStats"] });
    },
  });
}

export function useAddCase() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<CaseId, Error, AddCaseRequest>({
    mutationFn: async (req: AddCaseRequest) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as ActorWithMethods).addCase(
        toAddCasePayload(req),
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["emergencyCases"] });
      queryClient.invalidateQueries({ queryKey: ["bedStats"] });
    },
  });
}

export function useAddCaseFromQR() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<CaseId, Error, AddCaseRequest>({
    mutationFn: async (req: AddCaseRequest) => {
      if (!actor) throw new Error("Actor not available");
      return (actor as unknown as ActorWithMethods).addCaseFromQR(
        toAddCasePayload(req),
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["emergencyCases"] });
      queryClient.invalidateQueries({ queryKey: ["bedStats"] });
    },
  });
}
