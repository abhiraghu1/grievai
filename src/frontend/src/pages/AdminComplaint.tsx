import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  Loader2,
  UserCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PriorityBadge } from "../components/PriorityBadge";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import {
  useComplaintDetail,
  useUpdateComplaintStatus,
} from "../hooks/useBackend";
import { ComplaintStatus, Role } from "../types";
import type { StatusEntry } from "../types";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusTimeline({ history }: { history: StatusEntry[] }) {
  return (
    <div className="space-y-0">
      {history.map((entry, idx) => (
        <div
          key={`${String(entry.timestamp)}-${idx}`}
          className="flex gap-3"
          data-ocid={`admin_complaint.timeline_item.${idx + 1}`}
        >
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              {idx === 0 ? (
                <Clock className="w-4 h-4 text-primary" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-primary" />
              )}
            </div>
            {idx < history.length - 1 && (
              <div className="w-0.5 bg-border flex-1 mt-1 mb-1" />
            )}
          </div>
          <div className="pb-5 min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <StatusBadge status={entry.status} />
              <span className="text-xs text-muted-foreground">
                {formatDate(entry.timestamp)}
              </span>
            </div>
            {entry.note && (
              <p className="text-sm text-foreground/80">{entry.note}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminComplaint() {
  const { id } = useParams({ from: "/admin/complaint/$id" });
  const { isLoggedIn, profile, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();

  const complaintId = id ? BigInt(id) : null;
  const {
    data: complaint,
    isLoading,
    refetch,
  } = useComplaintDetail(complaintId);
  const updateStatus = useUpdateComplaintStatus();

  const [newStatus, setNewStatus] = useState<string>("");
  const [note, setNote] = useState("");
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      navigate({ to: "/login" });
    }
    if (
      !authLoading &&
      isLoggedIn &&
      profile &&
      profile.role !== Role.admin &&
      profile.role !== Role.officer
    ) {
      navigate({ to: "/dashboard" });
    }
  }, [isLoggedIn, profile, authLoading, navigate]);

  useEffect(() => {
    if (complaint) {
      setNewStatus(complaint.status as string);
    }
  }, [complaint]);

  async function handleUpdateStatus(e: React.FormEvent) {
    e.preventDefault();
    if (!complaintId || !newStatus) return;
    setUpdateError(null);
    setUpdateSuccess(false);
    const result = await updateStatus.mutateAsync({
      id: complaintId,
      status: newStatus as ComplaintStatus,
      note: note.trim() || null,
    });
    if (result.__kind__ === "ok") {
      setUpdateSuccess(true);
      setNote("");
      refetch();
    } else {
      setUpdateError(result.err);
    }
  }

  if (isLoading || authLoading) {
    return (
      <div
        className="max-w-4xl mx-auto px-4 py-10"
        data-ocid="admin_complaint.loading_state"
      >
        <Skeleton className="h-6 w-32 mb-6" />
        <Skeleton className="h-40 w-full mb-6" />
        <Skeleton className="h-60 w-full" />
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div
          className="bg-card border border-border rounded-xl p-12 text-center"
          data-ocid="admin_complaint.error_state"
        >
          <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-foreground mb-1">
            Complaint Not Found
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            The requested complaint could not be found.
          </p>
          <Button
            asChild
            variant="outline"
            data-ocid="admin_complaint.back_button"
          >
            <Link to="/admin">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Admin Panel
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Back */}
      <div className="mb-6">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          data-ocid="admin_complaint.back_link"
        >
          <Link to="/admin">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Admin Panel
          </Link>
        </Button>
      </div>

      {/* Header card */}
      <div
        className="bg-card border border-border rounded-2xl p-6 mb-6"
        data-ocid="admin_complaint.header_card"
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="min-w-0">
            <code className="text-sm text-primary font-mono bg-primary/8 px-2 py-1 rounded mb-2 inline-block">
              {complaint.complaintId}
            </code>
            <h1 className="text-2xl font-bold font-display text-foreground">
              {complaint.title}
            </h1>
          </div>
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            <StatusBadge status={complaint.status} />
            <PriorityBadge priority={complaint.priority} showDot />
          </div>
        </div>
        <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
          {complaint.description}
        </p>
        <div className="grid sm:grid-cols-3 gap-3 text-sm">
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-wide block mb-0.5">
              Citizen
            </span>
            <span className="font-medium text-foreground">
              {complaint.citizenName}
            </span>
          </div>
          {complaint.citizenMobile && (
            <div>
              <span className="text-xs text-muted-foreground uppercase tracking-wide block mb-0.5">
                Mobile
              </span>
              <span className="text-foreground">{complaint.citizenMobile}</span>
            </div>
          )}
          {(complaint.citizenState || complaint.citizenDistrict) && (
            <div>
              <span className="text-xs text-muted-foreground uppercase tracking-wide block mb-0.5">
                Location
              </span>
              <span className="text-foreground">
                {[complaint.citizenDistrict, complaint.citizenState]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </div>
          )}
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-wide block mb-0.5">
              Filed On
            </span>
            <span className="text-foreground">
              {formatDate(complaint.createdAt)}
            </span>
          </div>
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-wide block mb-0.5">
              Language
            </span>
            <span className="text-foreground">{complaint.language}</span>
          </div>
          {complaint.department && (
            <div>
              <span className="text-xs text-muted-foreground uppercase tracking-wide block mb-0.5">
                Department
              </span>
              <span className="text-foreground">{complaint.department}</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Update Status */}
        <div
          className="bg-card border border-border rounded-2xl p-6"
          data-ocid="admin_complaint.update_panel"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-primary" /> Update Status
          </h2>
          <form
            onSubmit={handleUpdateStatus}
            className="space-y-4"
            data-ocid="admin_complaint.update_form"
          >
            {updateSuccess && (
              <div
                className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3"
                data-ocid="admin_complaint.success_state"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <p className="text-sm text-emerald-700">
                  Status updated successfully.
                </p>
              </div>
            )}
            {updateError && (
              <div
                className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                data-ocid="admin_complaint.update_error_state"
              >
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                <p className="text-sm text-red-700">{updateError}</p>
              </div>
            )}
            <div className="space-y-1">
              <Label>New Status</Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger data-ocid="admin_complaint.status_select">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(ComplaintStatus).map((s) => (
                    <SelectItem key={s} value={s}>
                      {s
                        .replace("_", " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase())}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="update-note">
                Note{" "}
                <span className="text-xs text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Textarea
                id="update-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Add context or instructions for the citizen..."
                data-ocid="admin_complaint.note_textarea"
              />
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={updateStatus.isPending || !newStatus}
              data-ocid="admin_complaint.update_submit_button"
            >
              {updateStatus.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Status"
              )}
            </Button>
          </form>
        </div>

        {/* Status Timeline */}
        <div
          className="bg-card border border-border rounded-2xl p-6"
          data-ocid="admin_complaint.timeline_panel"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <ChevronRight className="w-5 h-5 text-primary" /> Status History
          </h2>
          {complaint.statusHistory.length > 0 ? (
            <StatusTimeline history={complaint.statusHistory} />
          ) : (
            <p className="text-sm text-muted-foreground">
              No status updates recorded yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
