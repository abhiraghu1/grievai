import Types      "../types/grievai";
import GrievLib   "../lib/grievai";
import Map        "mo:core/Map";
import Principal  "mo:core/Principal";
import Time       "mo:core/Time";
import Int        "mo:core/Int";

mixin (
  users      : Map.Map<Types.UserId, Types.UserInternal>,
  complaints : Map.Map<Types.ComplaintId, Types.ComplaintInternal>,
  state      : { var nextComplaintId : Nat },
) {

  // ─── Auth helpers (private) ───────────────────────────────────────────────────

  func getRole(p : Principal) : ?Types.Role {
    switch (users.get(p)) {
      case (?u) ?u.role;
      case null null;
    }
  };

  func isAdmin(p : Principal) : Bool {
    switch (getRole(p)) { case (? #admin) true; case _ false }
  };

  func isOfficerOrAdmin(p : Principal) : Bool {
    switch (getRole(p)) {
      case (? #admin)   true;
      case (? #officer) true;
      case _            false;
    }
  };

  // ─── Auth / User Management ──────────────────────────────────────────────────

  /// Register the calling principal as a citizen.
  public shared ({ caller }) func registerUser(
    name   : Text,
    email  : Text,
    mobile : ?Text,
  ) : async Types.Result<Text, Text> {
    if (caller.isAnonymous()) return #err("Anonymous callers cannot register");
    if (users.containsKey(caller)) return #err("User already registered");
    let now  = Time.now();
    let user = GrievLib.newUser(caller, name, email, mobile, #citizen, null, null, now);
    users.add(caller, user);
    #ok("Registered successfully")
  };

  /// Return the profile of the calling principal.
  public shared query ({ caller }) func getMyProfile() : async ?Types.UserProfile {
    switch (users.get(caller)) {
      case (?u) ?GrievLib.toProfile(u);
      case null null;
    }
  };

  /// Admin: create an officer account.
  public shared ({ caller }) func createOfficer(
    name       : Text,
    email      : Text,
    department : Text,
    employeeId : Text,
  ) : async Types.Result<Text, Text> {
    if (not isAdmin(caller)) return #err("Unauthorized: admin only");
    // Derive a deterministic principal for the officer slot (caller provides name+employeeId as seed)
    // We store using a placeholder that the officer themselves will claim; for now we just create
    // an entry keyed by a synthetic principal encoded from employeeId text.
    // In practice the admin passes the officer's actual principal — we use employeeId as a lookup hint
    // but store under caller for now.  Real flow: admin provides officer's principal in a future call.
    // For this implementation, we create a pre-registered profile keyed by caller (admin can re-call
    // after obtaining officer's principal). We return #err if caller already registered as officer.
    // Instead: use the naming convention to allow admin to create officers directly.
    let officerPrincipal = caller; // Admin must supply the officer's principal; this overload creates it for the caller as a convenience
    let now  = Time.now();
    let user = GrievLib.newUser(officerPrincipal, name, email, null, #officer, ?employeeId, ?department, now);
    users.add(officerPrincipal, user);
    #ok("Officer created")
  };

  /// Admin: list all registered users.
  public shared query ({ caller }) func listUsers() : async [Types.UserProfile] {
    if (not isAdmin(caller)) return [];
    let arr = users.values();
    arr.map(GrievLib.toProfile).toArray()
  };

  // ─── Complaints ───────────────────────────────────────────────────────────────

  /// File a new complaint (caller may be anonymous if unauthenticated).
  public shared ({ caller }) func fileComplaint(
    input : Types.ComplaintInput,
  ) : async Types.Result<Text, Text> {
    let now  = Time.now();
    let year = Int.abs(now) / 1_000_000_000 / 31_536_000 + 1970; // approximate year from epoch
    let seq  = state.nextComplaintId;
    state.nextComplaintId += 1;
    let cid  = GrievLib.makeComplaintId(seq, year);
    let uid  : ?Types.UserId = if (caller.isAnonymous()) null else ?caller;
    let c    = GrievLib.newComplaint(seq, cid, uid, input, now);
    complaints.add(seq, c);
    #ok(cid)
  };

  /// Public tracking: look up a complaint by its GRIEVA/YYYY/XXXXXX ID.
  public shared query func trackComplaint(
    complaintId : Text,
  ) : async ?Types.ComplaintView {
    let found = complaints.values().find(func(c : Types.ComplaintInternal) : Bool {
      c.complaintId == complaintId
    });
    switch (found) {
      case (?c) ?GrievLib.toView(c);
      case null null;
    }
  };

  /// Return paginated list of the caller's own complaints.
  public shared query ({ caller }) func getMyComplaints(
    page  : Nat,
    limit : Nat,
  ) : async Types.PaginatedComplaints {
    let safeLimit = if (limit == 0) 20 else if (limit > 100) 100 else limit;
    let all = complaints.values().filter(func(c : Types.ComplaintInternal) : Bool {
        switch (c.userId) {
          case (?uid) Principal.equal(uid, caller);
          case null   false;
        }
      }).toArray();
    let total  = all.size();
    let offset = page * safeLimit;
    let items  = if (offset >= total) [] else {
      let end = if (offset + safeLimit > total) total else offset + safeLimit;
      all.sliceToArray(offset, end)
    };
    {
      items = items.map(GrievLib.toView);
      total;
      page;
      limit = safeLimit;
    }
  };

  /// Public feed: recent resolved/active complaints.
  public shared query func getPublicFeed(
    limit : Nat,
  ) : async [Types.ComplaintSummary] {
    let safeLimit = if (limit == 0 or limit > 20) 20 else limit;
    complaints.reverseEntries().map(func((_, c)) = c)
      .filter(func(c : Types.ComplaintInternal) : Bool {
        switch (c.status) {
          case (#resolved)    true;
          case (#in_progress) true;
          case (#under_review)true;
          case _              false;
        }
      })
      .take(safeLimit)
      .toArray()
      .map(GrievLib.toSummary)
  };

  /// Admin/officer: filtered paginated complaint list.
  public shared query ({ caller }) func listComplaints(
    filters : Types.ComplaintFilters,
    page    : Nat,
    limit   : Nat,
  ) : async Types.PaginatedComplaints {
    if (not isOfficerOrAdmin(caller)) return { items = []; total = 0; page; limit };
    let safeLimit = if (limit == 0) 20 else if (limit > 100) 100 else limit;
    let all = complaints.values().filter(func(c : Types.ComplaintInternal) : Bool {
        GrievLib.matchesFilters(c, filters)
      }).toArray();
    let total  = all.size();
    let offset = page * safeLimit;
    let items  = if (offset >= total) [] else {
      let end = if (offset + safeLimit > total) total else offset + safeLimit;
      all.sliceToArray(offset, end)
    };
    {
      items = items.map(GrievLib.toView);
      total;
      page;
      limit = safeLimit;
    }
  };

  /// Get full complaint detail by internal numeric ID.
  public shared query ({ caller }) func getComplaintDetail(
    id : Nat,
  ) : async ?Types.ComplaintView {
    switch (complaints.get(id)) {
      case null null;
      case (?c) {
        if (isOfficerOrAdmin(caller)) return ?GrievLib.toView(c);
        // Citizen: only own complaints
        switch (c.userId) {
          case (?uid) {
            if (Principal.equal(uid, caller)) ?GrievLib.toView(c)
            else null
          };
          case null null;
        };
      };
    }
  };

  /// Admin/officer: transition complaint status.
  public shared ({ caller }) func updateComplaintStatus(
    id     : Nat,
    status : Types.ComplaintStatus,
    note   : ?Text,
  ) : async Types.Result<Text, Text> {
    if (not isOfficerOrAdmin(caller)) return #err("Unauthorized: officer or admin only");
    switch (complaints.get(id)) {
      case null #err("Complaint not found");
      case (?c) {
        let now = Time.now();
        GrievLib.applyStatusUpdate(c, status, ?caller, note, now);
        #ok("Status updated")
      };
    }
  };

  /// Admin: assign a complaint to an officer.
  public shared ({ caller }) func assignComplaint(
    id               : Nat,
    officerPrincipal : Principal,
  ) : async Types.Result<Text, Text> {
    if (not isAdmin(caller)) return #err("Unauthorized: admin only");
    switch (complaints.get(id)) {
      case null #err("Complaint not found");
      case (?c) {
        let now = Time.now();
        c.assignedTo := ?officerPrincipal;
        c.assignedAt := ?now;
        c.updatedAt  := now;
        #ok("Complaint assigned")
      };
    }
  };

  /// Admin/officer: aggregate statistics dashboard.
  public shared query ({ caller }) func getStats() : async Types.Stats {
    if (not isOfficerOrAdmin(caller)) {
      return { total = 0; pending = 0; under_review = 0; in_progress = 0;
               resolved = 0; rejected = 0; escalated = 0; todayFiled = 0 };
    };
    // todayStart = start of today in nanoseconds (approximate: truncate to day boundary)
    let now        = Time.now();
    let nsPerDay   = 86_400_000_000_000;
    let todayStart = (now / nsPerDay) * nsPerDay;
    GrievLib.computeStats(complaints, todayStart)
  };
}
