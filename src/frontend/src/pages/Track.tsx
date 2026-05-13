import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Clock,
  Loader2,
  Search,
} from "lucide-react";
import { useState } from "react";
import { PriorityBadge } from "../components/PriorityBadge";
import { StatusBadge } from "../components/StatusBadge";
import { useTrackComplaint } from "../hooks/useBackend";
import type { ComplaintView, StatusEntry } from "../types";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function normalizeId(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.match(/^[0-9]+$/)) {
    return `GRIEVA/2025/${trimmed.padStart(6, "0")}`;
  }
  return trimmed.toUpperCase();
}

function StatusTimeline({ history }: { history: StatusEntry[] }) {
  return (
    <div className="space-y-0">
      {history.map((entry, idx) => (
        <div
          key={`${String(entry.timestamp)}-${idx}`}
          className="flex gap-3"
          data-ocid={`track.timeline_item.${idx + 1}`}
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

function ComplaintDetail({ complaint }: { complaint: ComplaintView }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <code className="text-xs text-primary font-mono bg-primary/8 px-2 py-1 rounded mb-2 inline-block">
              {complaint.complaintId}
            </code>
            <h2 className="text-xl font-bold text-foreground">
              {complaint.title}
            </h2>
          </div>
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            <StatusBadge status={complaint.status} />
            <PriorityBadge priority={complaint.priority} showDot />
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{complaint.description}</p>
        {complaint.citizenState && (
          <p className="text-xs text-muted-foreground mt-2">
            📍{" "}
            {complaint.citizenDistrict ? `${complaint.citizenDistrict}, ` : ""}
            {complaint.citizenState}
          </p>
        )}
      </div>

      {/* Status Timeline */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-primary" />
          Status History
        </h3>
        {complaint.statusHistory.length > 0 ? (
          <StatusTimeline history={complaint.statusHistory} />
        ) : (
          <p className="text-sm text-muted-foreground">
            No status updates yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default function Track() {
  const [input, setInput] = useState("");
  const [searchId, setSearchId] = useState("");

  const {
    data: complaint,
    isLoading,
    isFetching,
  } = useTrackComplaint(searchId);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearchId(normalizeId(input));
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display text-foreground mb-1">
          Track Complaint
        </h1>
        <p className="text-muted-foreground">
          Enter your complaint ID to view its current status and history.
        </p>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="flex gap-2 mb-8"
        data-ocid="track.search_form"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="GRIEVA/2025/000001 or just 1"
          className="flex-1"
          data-ocid="track.search_input"
        />
        <Button
          type="submit"
          disabled={!input.trim() || isFetching}
          data-ocid="track.search_button"
        >
          {isFetching ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          <span className="ml-2 hidden sm:inline">Search</span>
        </Button>
      </form>

      {/* Results */}
      {isLoading && searchId && (
        <div
          className="flex items-center gap-3 py-12 justify-center"
          data-ocid="track.loading_state"
        >
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
          <span className="text-muted-foreground">Looking up complaint...</span>
        </div>
      )}

      {!isLoading && searchId && complaint === null && (
        <div
          className="bg-card border border-border rounded-xl p-10 text-center"
          data-ocid="track.empty_state"
        >
          <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-foreground mb-1">
            Complaint Not Found
          </h3>
          <p className="text-sm text-muted-foreground">
            No complaint found with ID <strong>{searchId}</strong>. Please
            verify the ID and try again.
          </p>
        </div>
      )}

      {!isLoading && complaint && <ComplaintDetail complaint={complaint} />}

      {!searchId && (
        <div
          className="bg-muted/30 border border-dashed border-border rounded-xl p-10 text-center"
          data-ocid="track.idle_state"
        >
          <Search className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">
            Enter a complaint ID above to see its status and history.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Format:{" "}
            <code className="bg-muted px-1 rounded">GRIEVA/2025/000001</code> or
            just the number
          </p>
        </div>
      )}
    </div>
  );
}
