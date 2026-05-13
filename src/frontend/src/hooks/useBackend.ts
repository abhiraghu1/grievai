import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  ComplaintFilters,
  ComplaintInput,
  ComplaintStatus,
  Result,
} from "../types";

// Central hook that returns the actor
export function useBackendActor() {
  return useActor(createActor);
}

// Public feed
export function usePublicFeed(limit = 20) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["publicFeed", limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublicFeed(BigInt(limit));
    },
    enabled: !isFetching,
    staleTime: 1000 * 30,
  });
}

// Stats
export function useStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getStats();
    },
    enabled: !isFetching,
    staleTime: 1000 * 60,
  });
}

// My complaints (authenticated)
export function useMyComplaints(page = 1, limit = 10) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myComplaints", page, limit],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyComplaints(BigInt(page), BigInt(limit));
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 30,
  });
}

// Track a complaint by public ID
export function useTrackComplaint(complaintId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["track", complaintId],
    queryFn: async () => {
      if (!actor || !complaintId) return null;
      return actor.trackComplaint(complaintId);
    },
    enabled: !!actor && !isFetching && complaintId.length > 0,
  });
}

// Complaint detail by numeric ID
export function useComplaintDetail(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["complaint", id?.toString()],
    queryFn: async () => {
      if (!actor || id == null) return null;
      return actor.getComplaintDetail(id);
    },
    enabled: !!actor && !isFetching && id != null,
  });
}

// List complaints (admin/officer)
export function useListComplaints(
  filters: ComplaintFilters,
  page = 1,
  limit = 20,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["complaints", filters, page, limit],
    queryFn: async () => {
      if (!actor) return null;
      return actor.listComplaints(filters, BigInt(page), BigInt(limit));
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 30,
  });
}

// List users (admin)
export function useListUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

// File complaint mutation
export function useFileComplaint() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<Result, Error, ComplaintInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      return actor.fileComplaint(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myComplaints"] });
      qc.invalidateQueries({ queryKey: ["publicFeed"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

// Register user mutation
export function useRegisterUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    Result,
    Error,
    { name: string; email: string; mobile: string | null }
  >({
    mutationFn: async ({ name, email, mobile }) => {
      if (!actor) throw new Error("Not connected");
      return actor.registerUser(name, email, mobile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });
}

// Update complaint status
export function useUpdateComplaintStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    Result,
    Error,
    { id: bigint; status: ComplaintStatus; note: string | null }
  >({
    mutationFn: async ({ id, status, note }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateComplaintStatus(id, status, note);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["complaints"] });
      qc.invalidateQueries({ queryKey: ["complaint"] });
    },
  });
}

// Assign complaint
export function useAssignComplaint() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    Result,
    Error,
    { id: bigint; officerPrincipal: Principal }
  >({
    mutationFn: async ({ id, officerPrincipal }) => {
      if (!actor) throw new Error("Not connected");
      return actor.assignComplaint(id, officerPrincipal);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["complaints"] });
    },
  });
}

// Create officer
export function useCreateOfficer() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<
    Result,
    Error,
    { name: string; email: string; department: string; employeeId: string }
  >({
    mutationFn: async ({ name, email, department, employeeId }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createOfficer(name, email, department, employeeId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
