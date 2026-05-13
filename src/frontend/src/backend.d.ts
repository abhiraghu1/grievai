import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    id: UserId;
    lastLoginAt?: Timestamp;
    name: string;
    createdAt: Timestamp;
    role: Role;
    isActive: boolean;
    email: string;
    employeeId?: string;
    mobile?: string;
    department?: string;
}
export type Timestamp = bigint;
export interface StatusEntry {
    status: ComplaintStatus;
    note?: string;
    updatedBy?: UserId;
    timestamp: Timestamp;
}
export interface Stats {
    resolved: bigint;
    total: bigint;
    pending: bigint;
    escalated: bigint;
    in_progress: bigint;
    todayFiled: bigint;
    rejected: bigint;
    under_review: bigint;
}
export interface ComplaintFilters {
    status?: ComplaintStatus;
    assignedTo?: UserId;
    toDate?: Timestamp;
    fromDate?: Timestamp;
    priority?: Priority;
    department?: string;
}
export type UserId = Principal;
export interface ComplaintSummary {
    id: ComplaintId;
    status: ComplaintStatus;
    title: string;
    complaintId: string;
    createdAt: Timestamp;
    priority: Priority;
    department?: string;
}
export type Result = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export type ComplaintId = bigint;
export interface PaginatedComplaints {
    total: bigint;
    page: bigint;
    limit: bigint;
    items: Array<ComplaintView>;
}
export interface ComplaintView {
    id: ComplaintId;
    status: ComplaintStatus;
    latitude?: number;
    resolutionNote?: string;
    title: string;
    departmentCode?: string;
    isEscalated: boolean;
    citizenMobile?: string;
    complaintId: string;
    assignedAt?: Timestamp;
    assignedTo?: UserId;
    userId?: UserId;
    citizenDistrict?: string;
    createdAt: Timestamp;
    escalationNote?: string;
    description: string;
    statusHistory: Array<StatusEntry>;
    language: string;
    citizenName: string;
    updatedAt: Timestamp;
    longitude?: number;
    citizenState?: string;
    priorityScore: number;
    priority: Priority;
    department?: string;
    locationText?: string;
    resolvedAt?: Timestamp;
}
export interface ComplaintInput {
    latitude?: number;
    title: string;
    departmentCode?: string;
    citizenMobile?: string;
    citizenDistrict?: string;
    description: string;
    language: string;
    citizenName: string;
    longitude?: number;
    citizenState?: string;
    department?: string;
    locationText?: string;
}
export enum ComplaintStatus {
    resolved = "resolved",
    pending = "pending",
    escalated = "escalated",
    in_progress = "in_progress",
    rejected = "rejected",
    under_review = "under_review"
}
export enum Priority {
    low = "low",
    high = "high",
    critical = "critical",
    medium = "medium"
}
export enum Role {
    admin = "admin",
    citizen = "citizen",
    officer = "officer"
}
export interface backendInterface {
    assignComplaint(id: bigint, officerPrincipal: Principal): Promise<Result>;
    createOfficer(name: string, email: string, department: string, employeeId: string): Promise<Result>;
    fileComplaint(input: ComplaintInput): Promise<Result>;
    getComplaintDetail(id: bigint): Promise<ComplaintView | null>;
    getMyComplaints(page: bigint, limit: bigint): Promise<PaginatedComplaints>;
    getMyProfile(): Promise<UserProfile | null>;
    getPublicFeed(limit: bigint): Promise<Array<ComplaintSummary>>;
    getStats(): Promise<Stats>;
    listComplaints(filters: ComplaintFilters, page: bigint, limit: bigint): Promise<PaginatedComplaints>;
    listUsers(): Promise<Array<UserProfile>>;
    registerUser(name: string, email: string, mobile: string | null): Promise<Result>;
    trackComplaint(complaintId: string): Promise<ComplaintView | null>;
    updateComplaintStatus(id: bigint, status: ComplaintStatus, note: string | null): Promise<Result>;
}
