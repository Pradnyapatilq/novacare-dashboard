import List "mo:core/List";
import Types "../types/emergency";
import Common "../types/common";
import EmergencyLib "../lib/emergency";

mixin (
  cases : List.List<Types.EmergencyCase>,
  state : Common.HospitalState,
  totalBeds : Nat,
) {
  public query func getAllCases() : async [Types.EmergencyCase] {
    EmergencyLib.getAllCases(cases);
  };

  public query func getActiveCases() : async [Types.EmergencyCase] {
    EmergencyLib.getActiveCases(cases);
  };

  public query func getBedStats() : async Types.BedStats {
    EmergencyLib.getBedStats(cases, totalBeds, state.availableBeds);
  };

  public func acceptCase(id : Common.CaseId) : async Bool {
    let (success, newAvailable) = EmergencyLib.acceptCase(cases, id, state.availableBeds);
    if (success) {
      state.availableBeds := newAvailable;
    };
    success;
  };

  public func rejectCase(id : Common.CaseId) : async Bool {
    EmergencyLib.rejectCase(cases, id);
  };

  public func addCase(req : Types.AddCaseRequest) : async Common.CaseId {
    let newCase = EmergencyLib.createCase(cases, state.nextCaseId, req);
    state.nextCaseId += 1;
    newCase.id;
  };

  public func addCaseFromQR(req : Types.AddCaseRequest) : async Common.CaseId {
    let newCase = EmergencyLib.createCase(cases, state.nextCaseId, req);
    state.nextCaseId += 1;
    newCase.id;
  };
};
