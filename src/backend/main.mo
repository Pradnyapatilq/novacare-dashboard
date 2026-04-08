import List "mo:core/List";
import Types "types/emergency";
import Common "types/common";
import EmergencyMixin "mixins/emergency-api";
import EmergencyLib "lib/emergency";

actor {
  let cases = List.empty<Types.EmergencyCase>();
  let state : Common.HospitalState = { var nextCaseId = 5; var availableBeds = 45 };
  let totalBeds : Nat = 50;

  EmergencyLib.initSampleData(cases);

  include EmergencyMixin(cases, state, totalBeds);
};
