import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/emergency";
import Common "../types/common";

module {
  public func createCase(
    cases : List.List<Types.EmergencyCase>,
    nextId : Nat,
    req : Types.AddCaseRequest,
  ) : Types.EmergencyCase {
    let newCase : Types.EmergencyCase = {
      id = nextId;
      patientName = req.patientName;
      bloodGroup = req.bloodGroup;
      condition = req.condition;
      distanceKm = req.distanceKm;
      reason = req.reason;
      status = #pending;
      createdAt = Time.now();
    };
    cases.add(newCase);
    newCase;
  };

  public func getAllCases(cases : List.List<Types.EmergencyCase>) : [Types.EmergencyCase] {
    cases.toArray();
  };

  public func getActiveCases(cases : List.List<Types.EmergencyCase>) : [Types.EmergencyCase] {
    cases.filter(func(c) { c.status == #pending }).toArray();
  };

  public func acceptCase(
    cases : List.List<Types.EmergencyCase>,
    id : Common.CaseId,
    availableBeds : Nat,
  ) : (Bool, Nat) {
    var found = false;
    cases.mapInPlace(
      func(c) {
        if (c.id == id and c.status == #pending) {
          found := true;
          { c with status = #accepted };
        } else {
          c;
        };
      }
    );
    if (found) {
      let newAvailable = if (availableBeds > 0) { availableBeds - 1 } else { 0 };
      (true, newAvailable);
    } else {
      (false, availableBeds);
    };
  };

  public func rejectCase(
    cases : List.List<Types.EmergencyCase>,
    id : Common.CaseId,
  ) : Bool {
    var found = false;
    cases.mapInPlace(
      func(c) {
        if (c.id == id and c.status == #pending) {
          found := true;
          { c with status = #rejected };
        } else {
          c;
        };
      }
    );
    found;
  };

  public func getBedStats(
    cases : List.List<Types.EmergencyCase>,
    totalBeds : Nat,
    availableBeds : Nat,
  ) : Types.BedStats {
    let activeCount = cases.filter(func(c) { c.status == #pending }).size();
    {
      total = totalBeds;
      available = availableBeds;
      activeEmergencies = activeCount;
    };
  };

  public func initSampleData(cases : List.List<Types.EmergencyCase>) {
    let now = Time.now();
    let samples : [Types.EmergencyCase] = [
      {
        id = 0;
        patientName = "James Okonkwo";
        bloodGroup = #OPos;
        condition = #critical;
        distanceKm = 2.3;
        reason = "Severe chest pain and difficulty breathing";
        status = #pending;
        createdAt = now - 300_000_000_000;
      },
      {
        id = 1;
        patientName = "Aisha Patel";
        bloodGroup = #APos;
        condition = #serious;
        distanceKm = 5.1;
        reason = "Head trauma from road accident";
        status = #pending;
        createdAt = now - 240_000_000_000;
      },
      {
        id = 2;
        patientName = "Carlos Mendez";
        bloodGroup = #BNeg;
        condition = #stabilized;
        distanceKm = 8.7;
        reason = "Fractured leg, pain managed on site";
        status = #pending;
        createdAt = now - 180_000_000_000;
      },
      {
        id = 3;
        patientName = "Mei Lin";
        bloodGroup = #ABPos;
        condition = #serious;
        distanceKm = 3.5;
        reason = "Allergic reaction, breathing stabilizing";
        status = #pending;
        createdAt = now - 120_000_000_000;
      },
      {
        id = 4;
        patientName = "David Osei";
        bloodGroup = #ONeg;
        condition = #stabilized;
        distanceKm = 1.2;
        reason = "Minor burns, wounds dressed";
        status = #pending;
        createdAt = now - 60_000_000_000;
      },
    ];
    for (s in samples.values()) {
      cases.add(s);
    };
  };
};
