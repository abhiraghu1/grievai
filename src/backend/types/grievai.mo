import CommonTypes "common";

module {
  // ─── Re-exports from common ─────────────────────────────────────────────────
  public type Timestamp     = CommonTypes.Timestamp;
  public type UserId        = CommonTypes.UserId;
  public type ComplaintId   = CommonTypes.ComplaintId;
  public type Role          = CommonTypes.Role;
  public type Priority      = CommonTypes.Priority;
  public type ComplaintStatus = CommonTypes.ComplaintStatus;
  public type Result<T, E>  = CommonTypes.Result<T, E>;

  // ─── User ────────────────────────────────────────────────────────────────────
  public type UserProfile = {
    id          : UserId;
    name        : Text;
    email       : Text;
    mobile      : ?Text;
    role        : Role;
    employeeId  : ?Text;   // officer-specific
    department  : ?Text;   // officer-specific
    isActive    : Bool;
    lastLoginAt : ?Timestamp;
    createdAt   : Timestamp;
  };

  // Mutable internal version (stored in canister state)
  public type UserInternal = {
    id          : UserId;
    var name        : Text;
    var email       : Text;
    var mobile      : ?Text;
    var role        : Role;
    var employeeId  : ?Text;
    var department  : ?Text;
    var isActive    : Bool;
    var lastLoginAt : ?Timestamp;
    createdAt   : Timestamp;
  };

  // ─── Status History Entry ────────────────────────────────────────────────────
  public type StatusEntry = {
    status    : ComplaintStatus;
    updatedBy : ?UserId;
    note      : ?Text;
    timestamp : Timestamp;
  };

  // ─── Complaint Internal (stored) ─────────────────────────────────────────────
  public type ComplaintInternal = {
    id             : ComplaintId;
    complaintId    : Text;          // e.g. "GRIEVA/2026/000001"
    userId         : ?UserId;       // null for anonymous
    citizenName    : Text;
    citizenMobile  : ?Text;
    citizenState   : ?Text;
    citizenDistrict: ?Text;
    title          : Text;
    description    : Text;
    language       : Text;
    department     : ?Text;
    departmentCode : ?Text;
    var priority       : Priority;
    var priorityScore  : Float;
    var status         : ComplaintStatus;
    var statusHistory  : [StatusEntry];
    var assignedTo     : ?UserId;
    var assignedAt     : ?Timestamp;
    var isEscalated    : Bool;
    var escalationNote : ?Text;
    latitude       : ?Float;
    longitude      : ?Float;
    locationText   : ?Text;
    var resolvedAt     : ?Timestamp;
    var resolutionNote : ?Text;
    createdAt      : Timestamp;
    var updatedAt      : Timestamp;
  };

  // ─── Complaint Public View ────────────────────────────────────────────────────
  public type ComplaintView = {
    id             : ComplaintId;
    complaintId    : Text;
    userId         : ?UserId;
    citizenName    : Text;
    citizenMobile  : ?Text;
    citizenState   : ?Text;
    citizenDistrict: ?Text;
    title          : Text;
    description    : Text;
    language       : Text;
    department     : ?Text;
    departmentCode : ?Text;
    priority       : Priority;
    priorityScore  : Float;
    status         : ComplaintStatus;
    statusHistory  : [StatusEntry];
    assignedTo     : ?UserId;
    assignedAt     : ?Timestamp;
    isEscalated    : Bool;
    escalationNote : ?Text;
    latitude       : ?Float;
    longitude      : ?Float;
    locationText   : ?Text;
    resolvedAt     : ?Timestamp;
    resolutionNote : ?Text;
    createdAt      : Timestamp;
    updatedAt      : Timestamp;
  };

  // Brief summary for feeds / lists
  public type ComplaintSummary = {
    id          : ComplaintId;
    complaintId : Text;
    title       : Text;
    department  : ?Text;
    priority    : Priority;
    status      : ComplaintStatus;
    createdAt   : Timestamp;
  };

  // ─── Input types ─────────────────────────────────────────────────────────────
  public type ComplaintInput = {
    citizenName    : Text;
    citizenMobile  : ?Text;
    citizenState   : ?Text;
    citizenDistrict: ?Text;
    title          : Text;
    description    : Text;
    language       : Text;
    department     : ?Text;
    departmentCode : ?Text;
    latitude       : ?Float;
    longitude      : ?Float;
    locationText   : ?Text;
  };

  public type ComplaintFilters = {
    status     : ?ComplaintStatus;
    priority   : ?Priority;
    department : ?Text;
    assignedTo : ?UserId;
    fromDate   : ?Timestamp;
    toDate     : ?Timestamp;
  };

  // ─── Paginated result ─────────────────────────────────────────────────────────
  public type PaginatedComplaints = {
    items : [ComplaintView];
    total : Nat;
    page  : Nat;
    limit : Nat;
  };

  // ─── Stats ────────────────────────────────────────────────────────────────────
  public type Stats = {
    total       : Nat;
    pending     : Nat;
    under_review: Nat;
    in_progress : Nat;
    resolved    : Nat;
    rejected    : Nat;
    escalated   : Nat;
    todayFiled  : Nat;
  };
}
