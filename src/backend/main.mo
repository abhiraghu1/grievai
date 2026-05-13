import Map   "mo:core/Map";
import Types "types/grievai";
import GrievApiMixin "mixins/grievai-api";

persistent actor Main {
  // ─── State ─────────────────────────────────────────────────────────────────────
  let users      = Map.empty<Types.UserId, Types.UserInternal>();
  let complaints = Map.empty<Types.ComplaintId, Types.ComplaintInternal>();
  let state      = { var nextComplaintId : Nat = 1 };

  // ─── Mixin inclusion (all public functions) ───────────────────────────────────
  include GrievApiMixin(users, complaints, state);
};
