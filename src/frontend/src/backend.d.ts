import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type CaseId = bigint;
export interface AddCaseRequest {
    distanceKm: number;
    bloodGroup: BloodGroup;
    patientName: string;
    condition: Condition;
    reason: string;
}
export interface EmergencyCase {
    id: CaseId;
    status: CaseStatus;
    createdAt: Timestamp;
    distanceKm: number;
    bloodGroup: BloodGroup;
    patientName: string;
    condition: Condition;
    reason: string;
}
export interface BedStats {
    total: bigint;
    activeEmergencies: bigint;
    available: bigint;
}
export enum BloodGroup {
    ANeg = "ANeg",
    APos = "APos",
    BNeg = "BNeg",
    BPos = "BPos",
    ONeg = "ONeg",
    OPos = "OPos",
    ABNeg = "ABNeg",
    ABPos = "ABPos"
}
export enum CaseStatus {
    pending = "pending",
    rejected = "rejected",
    accepted = "accepted"
}
export enum Condition {
    critical = "critical",
    serious = "serious",
    stabilized = "stabilized"
}
export interface backendInterface {
    acceptCase(id: CaseId): Promise<boolean>;
    addCase(req: AddCaseRequest): Promise<CaseId>;
    addCaseFromQR(req: AddCaseRequest): Promise<CaseId>;
    getActiveCases(): Promise<Array<EmergencyCase>>;
    getAllCases(): Promise<Array<EmergencyCase>>;
    getBedStats(): Promise<BedStats>;
    rejectCase(id: CaseId): Promise<boolean>;
}
