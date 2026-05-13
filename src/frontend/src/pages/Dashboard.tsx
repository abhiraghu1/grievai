import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Loader2,
  PlusCircle,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PriorityBadge } from "../components/PriorityBadge";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useMyComplaints } from "../hooks/useBackend";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Dashboard() {
  const { isLoggedIn, profile, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      navigate({ to: "/login" });
    }
  }, [isLoggedIn, authLoading, navigate]);

  const { data: paginated, isLoading } = useMyComplaints(page, limit);

  const totalPages = paginated ? Math.ceil(Number(paginated.total) / limit) : 1;

  if (authLoading) {
    return (
      <div
        className="max-w-4xl mx-auto px-4 py-10"
        data-ocid="dashboard.loading_state"
      >
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Profile banner */}
      <div
        className="bg-primary text-primary-foreground rounded-2xl p-6 mb-8"
        data-ocid="dashboard.profile_card"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center text-2xl font-bold">
            {profile?.name?.charAt(0).toUpperCase() ?? (
              <User className="w-7 h-7" />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold">{profile?.name ?? "Citizen"}</h1>
            <p className="text-primary-foreground/70 text-sm">
              {profile?.email ?? ""}
            </p>
            {profile?.mobile && (
              <p className="text-primary-foreground/60 text-xs">
                {profile.mobile}
              </p>
            )}
          </div>
          <Button
            asChild
            className="ml-auto bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90"
            size="sm"
            data-ocid="dashboard.new_complaint_button"
          >
            <Link to="/complaint/new">
              <PlusCircle className="w-4 h-4 mr-1.5" /> New Complaint
            </Link>
          </Button>
        </div>
      </div>

      {/* Complaints List */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold font-display text-foreground">
          My Complaints
        </h2>
        {paginated && (
          <span className="text-sm text-muted-foreground">
            {Number(paginated.total)} total
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="dashboard.list_loading_state">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : !paginated?.items.length ? (
        <div
          className="bg-card border border-dashed border-border rounded-xl p-12 text-center"
          data-ocid="dashboard.empty_state"
        >
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-foreground mb-1">
            No complaints yet
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            You haven't filed any complaints yet.
          </p>
          <Button asChild data-ocid="dashboard.file_first_button">
            <Link to="/complaint/new">
              <PlusCircle className="w-4 h-4 mr-1.5" /> File Your First
              Complaint
            </Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-3" data-ocid="dashboard.complaints_list">
          {paginated.items.map((item, idx) => (
            <div
              key={item.id.toString()}
              className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors"
              data-ocid={`dashboard.complaint_item.${idx + 1}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <code className="text-xs text-primary font-mono bg-primary/8 px-1.5 py-0.5 rounded mb-1.5 inline-block">
                    {item.complaintId}
                  </code>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatDate(item.createdAt)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <StatusBadge status={item.status} />
                  <PriorityBadge priority={item.priority} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          className="flex items-center justify-center gap-3 mt-6"
          data-ocid="dashboard.pagination"
        >
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            data-ocid="dashboard.pagination_prev"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            data-ocid="dashboard.pagination_next"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
