import Common "common";

module {
  public type BloodGroup = {
    #APos; #ANeg;
    #BPos; #BNeg;
    #OPos; #ONeg;
    #ABPos; #ABNeg;
  };

  public type Condition = {
    #critical;
    #serious;
    #stabilized;
  };

  public type CaseStatus = {
    #pending;
    #accepted;
    #rejected;
  };

  public type EmergencyCase = {
    id : Common.CaseId;
    patientName : Text;
    bloodGroup : BloodGroup;
    condition : Condition;
    distanceKm : Float;
    reason : Text;
    status : CaseStatus;
    createdAt : Common.Timestamp;
  };

  public type BedStats = {
    total : Nat;
    available : Nat;
    activeEmergencies : Nat;
  };

  public type AddCaseRequest = {
    patientName : Text;
    bloodGroup : BloodGroup;
    condition : Condition;
    distanceKm : Float;
    reason : Text;
  };
};
