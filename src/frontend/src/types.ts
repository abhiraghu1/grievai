// Re-export all backend types
export type {
  UserProfile,
  ComplaintView,
  ComplaintSummary,
  ComplaintInput,
  ComplaintFilters,
  PaginatedComplaints,
  Stats,
  StatusEntry,
  Timestamp,
  ComplaintId,
  UserId,
  Result,
} from "./backend";

export { ComplaintStatus, Priority, Role } from "./backend";

// Frontend-specific types
export type AuthState = {
  principal: string | null;
  profile: import("./backend").UserProfile | null;
  isLoading: boolean;
};

export type NavItem = {
  label: string;
  path: string;
  requiresAuth?: boolean;
  roles?: import("./backend").Role[];
};
