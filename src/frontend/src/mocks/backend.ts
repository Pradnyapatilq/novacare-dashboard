import type { backendInterface } from "../backend";
import { BloodGroup, CaseStatus, Condition } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

let cases = [
  {
    id: BigInt(0),
    patientName: "James Okonkwo",
    bloodGroup: BloodGroup.OPos,
    condition: Condition.critical,
    distanceKm: 2.3,
    reason: "Severe chest pain and difficulty breathing",
    status: CaseStatus.pending,
    createdAt: now - BigInt(300_000_000_000),
  },
  {
    id: BigInt(1),
    patientName: "Aisha Patel",
    bloodGroup: BloodGroup.APos,
    condition: Condition.serious,
    distanceKm: 5.1,
    reason: "Head trauma from road accident",
    status: CaseStatus.pending,
    createdAt: now - BigInt(240_000_000_000),
  },
  {
    id: BigInt(2),
    patientName: "Carlos Mendez",
    bloodGroup: BloodGroup.BNeg,
    condition: Condition.stabilized,
    distanceKm: 8.7,
    reason: "Fractured leg, pain managed on site",
    status: CaseStatus.pending,
    createdAt: now - BigInt(180_000_000_000),
  },
  {
    id: BigInt(3),
    patientName: "Mei Lin",
    bloodGroup: BloodGroup.ABPos,
    condition: Condition.serious,
    distanceKm: 3.5,
    reason: "Allergic reaction, breathing stabilizing",
    status: CaseStatus.pending,
    createdAt: now - BigInt(120_000_000_000),
  },
  {
    id: BigInt(4),
    patientName: "David Osei",
    bloodGroup: BloodGroup.ONeg,
    condition: Condition.stabilized,
    distanceKm: 1.2,
    reason: "Minor burns, wounds dressed",
    status: CaseStatus.pending,
    createdAt: now - BigInt(60_000_000_000),
  },
];

let availableBeds = 45;
const totalBeds = 50;
let nextId = BigInt(5);

export const mockBackend: backendInterface = {
  getActiveCases: async () => cases.filter((c) => c.status === CaseStatus.pending),
  getAllCases: async () => [...cases],
  getBedStats: async () => ({
    total: BigInt(totalBeds),
    available: BigInt(availableBeds),
    activeEmergencies: BigInt(cases.filter((c) => c.status === CaseStatus.pending).length),
  }),
  acceptCase: async (id) => {
    const c = cases.find((c) => c.id === id && c.status === CaseStatus.pending);
    if (c) {
      c.status = CaseStatus.accepted;
      if (availableBeds > 0) availableBeds--;
      return true;
    }
    return false;
  },
  rejectCase: async (id) => {
    const c = cases.find((c) => c.id === id && c.status === CaseStatus.pending);
    if (c) {
      c.status = CaseStatus.rejected;
      return true;
    }
    return false;
  },
  addCase: async (req) => {
    const id = nextId++;
    cases.push({ ...req, id, status: CaseStatus.pending, createdAt: BigInt(Date.now()) * BigInt(1_000_000) });
    return id;
  },
  addCaseFromQR: async (req) => {
    const id = nextId++;
    cases.push({ ...req, id, status: CaseStatus.pending, createdAt: BigInt(Date.now()) * BigInt(1_000_000) });
    return id;
  },
};
