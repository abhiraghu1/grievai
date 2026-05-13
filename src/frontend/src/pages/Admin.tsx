import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  Search,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PriorityBadge } from "../components/PriorityBadge";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useListComplaints, useStats } from "../hooks/useBackend";
import { ComplaintStatus, Priority, Role } from "../types";
import type { ComplaintFilters } from "../types";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground leading-tight">
          {value}
        </p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export default function Admin() {
  const { isLoggedIn, profile, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const limit = 20;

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

  const filters: ComplaintFilters = {
    ...(statusFilter !== "all"
      ? { status: statusFilter as ComplaintStatus }
      : {}),
    ...(priorityFilter !== "all"
      ? { priority: priorityFilter as Priority }
      : {}),
  };

  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: paginated, isLoading: listLoading } = useListComplaints(
    filters,
    page,
    limit,
  );

  const totalPages = paginated ? Math.ceil(Number(paginated.total) / limit) : 1;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display text-foreground mb-1">
          Admin Panel
        </h1>
        <p className="text-muted-foreground">
          Monitor and manage all citizen grievances.
        </p>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        data-ocid="admin.stats_section"
      >
        {statsLoading ? (
          ["1", "2", "3", "4"].map((k) => (
            <Skeleton key={k} className="h-20 w-full" />
          ))
        ) : stats ? (
          <>
            <StatCard
              label="Total Complaints"
              value={Number(stats.total)}
              icon={BarChart3}
              color="bg-primary/10 text-primary"
            />
            <StatCard
              label="Pending"
              value={Number(stats.pending)}
              icon={Clock}
              color="bg-amber-100 text-amber-700"
            />
            <StatCard
              label="In Progress"
              value={Number(stats.in_progress)}
              icon={Users}
              color="bg-indigo-100 text-indigo-700"
            />
            <StatCard
              label="Resolved"
              value={Number(stats.resolved)}
              icon={CheckCircle2}
              color="bg-emerald-100 text-emerald-700"
            />
            <StatCard
              label="Under Review"
              value={Number(stats.under_review)}
              icon={Filter}
              color="bg-blue-100 text-blue-700"
            />
            <StatCard
              label="Escalated"
              value={Number(stats.escalated)}
              icon={AlertTriangle}
              color="bg-orange-100 text-orange-700"
            />
            <StatCard
              label="Rejected"
              value={Number(stats.rejected)}
              icon={AlertTriangle}
              color="bg-red-100 text-red-700"
            />
            <StatCard
              label="Today Filed"
              value={Number(stats.todayFiled)}
              icon={BarChart3}
              color="bg-secondary text-secondary-foreground"
            />
          </>
        ) : null}
      </div>

      {/* Filters */}
      <div
        className="bg-card border border-border rounded-xl p-4 mb-6 flex flex-wrap gap-3 items-center"
        data-ocid="admin.filter_bar"
      >
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search complaints..."
            className="border-0 shadow-none focus-visible:ring-0 h-8 p-0"
            data-ocid="admin.search_input"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-40" data-ocid="admin.status_filter">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {Object.values(ComplaintStatus).map((s) => (
              <SelectItem key={s} value={s}>
                {s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={priorityFilter}
          onValueChange={(v) => {
            setPriorityFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-36" data-ocid="admin.priority_filter">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            {Object.values(Priority).map((p) => (
              <SelectItem key={p} value={p}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      {listLoading ? (
        <div className="space-y-2" data-ocid="admin.list_loading_state">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      ) : !paginated?.items.length ? (
        <div
          className="bg-card border border-dashed border-border rounded-xl p-12 text-center"
          data-ocid="admin.empty_state"
        >
          <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">
            No complaints found matching the selected filters.
          </p>
        </div>
      ) : (
        <div
          className="bg-card border border-border rounded-xl overflow-hidden"
          data-ocid="admin.complaints_table"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Complaint ID
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Citizen
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Title
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Priority
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Date
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginated.items
                  .filter(
                    (item) =>
                      !search ||
                      item.title.toLowerCase().includes(search.toLowerCase()) ||
                      item.citizenName
                        .toLowerCase()
                        .includes(search.toLowerCase()),
                  )
                  .map((item, idx) => (
                    <tr
                      key={item.id.toString()}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`admin.complaint_row.${idx + 1}`}
                    >
                      <td className="px-4 py-3">
                        <code className="text-xs text-primary font-mono bg-primary/8 px-1.5 py-0.5 rounded">
                          {item.complaintId}
                        </code>
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground">
                        {item.citizenName}
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground max-w-[200px] truncate">
                        {item.title}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-4 py-3">
                        <PriorityBadge priority={item.priority} />
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          data-ocid={`admin.view_button.${idx + 1}`}
                        >
                          <Link
                            to="/admin/complaint/$id"
                            params={{ id: item.id.toString() }}
                          >
                            View
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          className="flex items-center justify-center gap-3 mt-6"
          data-ocid="admin.pagination"
        >
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            data-ocid="admin.pagination_prev"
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
            data-ocid="admin.pagination_next"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
