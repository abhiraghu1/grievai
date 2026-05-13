import Debug "mo:core/Debug";

module {
  public type Timestamp = Int; // nanoseconds from Time.now()
  public type UserId = Principal;
  public type ComplaintId = Nat;

  public type Role = {
    #citizen;
    #officer;
    #admin;
  };

  public type Priority = {
    #low;
    #medium;
    #high;
    #critical;
  };

  public type ComplaintStatus = {
    #pending;
    #under_review;
    #in_progress;
    #resolved;
    #rejected;
    #escalated;
  };

  /// Generic Result type used across the API
  public type Result<T, E> = {
    #ok : T;
    #err : E;
  };
}
