module {
  public type Timestamp = Int;
  public type CaseId = Nat;

  public type HospitalState = {
    var nextCaseId : Nat;
    var availableBeds : Nat;
  };
};
