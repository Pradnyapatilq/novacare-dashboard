export type BloodGroup =
  | "APos"
  | "ANeg"
  | "BPos"
  | "BNeg"
  | "OPos"
  | "ONeg"
  | "ABPos"
  | "ABNeg";

export type Condition = "critical" | "serious" | "stabilized";

export type CaseStatus = "pending" | "accepted" | "rejected";

export type CaseId = bigint;

export interface EmergencyCase {
  id: CaseId;
  patientName: string;
  bloodGroup: BloodGroup;
  condition: Condition;
  distanceKm: number;
  reason: string;
  status: CaseStatus;
  createdAt: bigint;
}

export interface BedStats {
  total: bigint;
  available: bigint;
  activeEmergencies: bigint;
}

export interface AddCaseRequest {
  patientName: string;
  bloodGroup: BloodGroup;
  condition: Condition;
  distanceKm: number;
  reason: string;
}

export const BLOOD_GROUPS: BloodGroup[] = [
  "APos",
  "ANeg",
  "BPos",
  "BNeg",
  "OPos",
  "ONeg",
  "ABPos",
  "ABNeg",
];

export const BLOOD_GROUP_LABELS: Record<BloodGroup, string> = {
  APos: "A+",
  ANeg: "A−",
  BPos: "B+",
  BNeg: "B−",
  OPos: "O+",
  ONeg: "O−",
  ABPos: "AB+",
  ABNeg: "AB−",
};

export const CONDITIONS: Condition[] = ["critical", "serious", "stabilized"];

export const CONDITION_LABELS: Record<Condition, string> = {
  critical: "Critical",
  serious: "Serious",
  stabilized: "Stabilized",
};
