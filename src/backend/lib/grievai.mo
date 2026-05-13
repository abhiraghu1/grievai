import Types     "../types/grievai";
import Map       "mo:core/Map";
import Principal "mo:core/Principal";

module {
  // ─── User helpers ─────────────────────────────────────────────────────────────

  /// Build a new internal User record (mutable fields pre-set)
  public func newUser(
    id         : Types.UserId,
    name       : Text,
    email      : Text,
    mobile     : ?Text,
    role       : Types.Role,
    employeeId : ?Text,
    department : ?Text,
    createdAt  : Types.Timestamp,
  ) : Types.UserInternal {
    {
      id;
      var name;
      var email;
      var mobile;
      var role;
      var employeeId;
      var department;
      var isActive    = true;
      var lastLoginAt = null;
      createdAt;
    }
  };

  /// Project mutable internal record to the shareable UserProfile
  public func toProfile(u : Types.UserInternal) : Types.UserProfile {
    {
      id          = u.id;
      name        = u.name;
      email       = u.email;
      mobile      = u.mobile;
      role        = u.role;
      employeeId  = u.employeeId;
      department  = u.department;
      isActive    = u.isActive;
      lastLoginAt = u.lastLoginAt;
      createdAt   = u.createdAt;
    }
  };

  // ─── Complaint helpers ────────────────────────────────────────────────────────

  /// Generate a human-readable complaint ID like "GRIEVA/2026/000001"
  public func makeComplaintId(seq : Nat, year : Nat) : Text {
    let seqText = seq.toText();
    let pad =
      if (seqText.size() >= 6) seqText
      else {
        var s = seqText;
        var i = seqText.size();
        while (i < 6) { s := "0" # s; i += 1 };
        s
      };
    "GRIEVA/" # year.toText() # "/" # pad
  };

  /// Create a new internal Complaint record from an input
  public func newComplaint(
    id          : Types.ComplaintId,
    complaintId : Text,
    caller      : ?Types.UserId,
    input       : Types.ComplaintInput,
    createdAt   : Types.Timestamp,
  ) : Types.ComplaintInternal {
    {
      id;
      complaintId;
      userId         = caller;
      citizenName    = input.citizenName;
      citizenMobile  = input.citizenMobile;
      citizenState   = input.citizenState;
      citizenDistrict= input.citizenDistrict;
      title          = input.title;
      description    = input.description;
      language       = input.language;
      department     = input.department;
      departmentCode = input.departmentCode;
      var priority       = #medium;
      var priorityScore  = 0.5;
      var status         = #pending;
      var statusHistory  = [{ status = #pending; updatedBy = caller; note = null; timestamp = createdAt }];
      var assignedTo     = null;
      var assignedAt     = null;
      var isEscalated    = false;
      var escalationNote = null;
      latitude       = input.latitude;
      longitude      = input.longitude;
      locationText   = input.locationText;
      var resolvedAt     = null;
      var resolutionNote = null;
      createdAt;
      var updatedAt      = createdAt;
    }
  };

  /// Project mutable internal record to the shareable ComplaintView
  public func toView(c : Types.ComplaintInternal) : Types.ComplaintView {
    {
      id             = c.id;
      complaintId    = c.complaintId;
      userId         = c.userId;
      citizenName    = c.citizenName;
      citizenMobile  = c.citizenMobile;
      citizenState   = c.citizenState;
      citizenDistrict= c.citizenDistrict;
      title          = c.title;
      description    = c.description;
      language       = c.language;
      department     = c.department;
      departmentCode = c.departmentCode;
      priority       = c.priority;
      priorityScore  = c.priorityScore;
      status         = c.status;
      statusHistory  = c.statusHistory;
      assignedTo     = c.assignedTo;
      assignedAt     = c.assignedAt;
      isEscalated    = c.isEscalated;
      escalationNote = c.escalationNote;
      latitude       = c.latitude;
      longitude      = c.longitude;
      locationText   = c.locationText;
      resolvedAt     = c.resolvedAt;
      resolutionNote = c.resolutionNote;
      createdAt      = c.createdAt;
      updatedAt      = c.updatedAt;
    }
  };

  /// Project to a slim ComplaintSummary (for feeds)
  public func toSummary(c : Types.ComplaintInternal) : Types.ComplaintSummary {
    {
      id          = c.id;
      complaintId = c.complaintId;
      title       = c.title;
      department  = c.department;
      priority    = c.priority;
      status      = c.status;
      createdAt   = c.createdAt;
    }
  };

  /// Apply status transition and append to history
  public func applyStatusUpdate(
    c         : Types.ComplaintInternal,
    newStatus : Types.ComplaintStatus,
    updatedBy : ?Types.UserId,
    note      : ?Text,
    now       : Types.Timestamp,
  ) : () {
    let entry : Types.StatusEntry = { status = newStatus; updatedBy; note; timestamp = now };
    c.statusHistory := c.statusHistory.concat([entry]);
    c.status        := newStatus;
    c.updatedAt     := now;
    switch (newStatus) {
      case (#resolved) {
        c.resolvedAt     := ?now;
        c.resolutionNote := note;
      };
      case (#escalated) {
        c.isEscalated    := true;
        c.escalationNote := note;
      };
      case _ {};
    };
  };

  /// Check whether `filters` match a complaint (for list filtering)
  public func matchesFilters(
    c       : Types.ComplaintInternal,
    filters : Types.ComplaintFilters,
  ) : Bool {
    switch (filters.status) {
      case (?s) { if (c.status != s) return false };
      case null {};
    };
    switch (filters.priority) {
      case (?p) { if (c.priority != p) return false };
      case null {};
    };
    switch (filters.department) {
      case (?d) {
        switch (c.department) {
          case (?cd) { if (cd != d) return false };
          case null  { return false };
        };
      };
      case null {};
    };
    switch (filters.assignedTo) {
      case (?a) {
        switch (c.assignedTo) {
          case (?ca) { if (not Principal.equal(ca, a)) return false };
          case null  { return false };
        };
      };
      case null {};
    };
    switch (filters.fromDate) {
      case (?fd) { if (c.createdAt < fd) return false };
      case null  {};
    };
    switch (filters.toDate) {
      case (?td) { if (c.createdAt > td) return false };
      case null  {};
    };
    true
  };

  /// Compute aggregate Stats from the complaints map
  public func computeStats(
    complaints : Map.Map<Types.ComplaintId, Types.ComplaintInternal>,
    todayStart : Types.Timestamp,
  ) : Types.Stats {
    var total        = 0;
    var pending      = 0;
    var under_review = 0;
    var in_progress  = 0;
    var resolved     = 0;
    var rejected     = 0;
    var escalated    = 0;
    var todayFiled   = 0;
    for ((_, c) in complaints.entries()) {
      total += 1;
      switch (c.status) {
        case (#pending)      { pending      += 1 };
        case (#under_review) { under_review += 1 };
        case (#in_progress)  { in_progress  += 1 };
        case (#resolved)     { resolved     += 1 };
        case (#rejected)     { rejected     += 1 };
        case (#escalated)    { escalated    += 1 };
      };
      if (c.createdAt >= todayStart) { todayFiled += 1 };
    };
    { total; pending; under_review; in_progress; resolved; rejected; escalated; todayFiled }
  };
}
