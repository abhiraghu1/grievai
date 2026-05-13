import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FileText,
  Search,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { PriorityBadge } from "../components/PriorityBadge";
import { StatusBadge } from "../components/StatusBadge";
import { useFileComplaint, usePublicFeed } from "../hooks/useBackend";
import type { ComplaintInput } from "../types";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Home() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [successId, setSuccessId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data: feed, isLoading: feedLoading } = usePublicFeed(10);
  const fileComplaint = useFileComplaint();

  async function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !title.trim() || !desc.trim()) {
      setErrorMsg("Name, title, and description are required.");
      return;
    }
    const input: ComplaintInput = {
      citizenName: name.trim(),
      title: title.trim(),
      description: desc.trim(),
      language: "English",
      citizenState: state.trim() || undefined,
      citizenDistrict: district.trim() || undefined,
    };
    const result = await fileComplaint.mutateAsync(input);
    if (result.__kind__ === "ok") {
      setSuccessId(result.ok);
      setName("");
      setTitle("");
      setDesc("");
      setState("");
      setDistrict("");
    } else {
      setErrorMsg(result.err);
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-foreground/15 flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-display tracking-tight mb-3">
            GrievAI
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-2 max-w-xl mx-auto">
            India's AI-powered Civic Grievance Redressal Platform
          </p>
          <p className="text-sm text-primary-foreground/60 mb-8">
            File complaints, track status, and get timely resolutions from
            government authorities.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90"
            >
              <Link to="/complaint/new" data-ocid="home.full_complaint_button">
                <FileText className="w-4 h-4 mr-2" /> File Full Complaint
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link to="/track" data-ocid="home.track_button">
                <Search className="w-4 h-4 mr-2" /> Track Complaint
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick File Section */}
      <section className="bg-muted/30 border-b border-border py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-foreground mb-1">
            Quick Complaint
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            File a complaint quickly without registration
          </p>

          {successId ? (
            <div
              className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 flex flex-col items-center text-center"
              data-ocid="home.success_state"
            >
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-3" />
              <h3 className="text-lg font-semibold text-emerald-900 mb-1">
                Complaint Filed Successfully!
              </h3>
              <p className="text-sm text-emerald-700 mb-3">
                Your complaint has been registered.
              </p>
              <div className="bg-card border border-emerald-200 rounded-lg px-5 py-3 mb-4">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Your Complaint ID
                </p>
                <p className="text-xl font-bold font-mono text-primary tracking-wider">
                  {successId}
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSuccessId(null)}
                  data-ocid="home.file_another_button"
                >
                  File Another
                </Button>
                <Button asChild size="sm" data-ocid="home.track_new_button">
                  <Link to="/track">Track Status</Link>
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleQuickSubmit}
              className="bg-card border border-border rounded-xl p-6 space-y-4 shadow-card"
              data-ocid="home.quick_form"
            >
              {errorMsg && (
                <div
                  className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                  data-ocid="home.form_error_state"
                >
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700">{errorMsg}</p>
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="quick-name">
                    Your Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="quick-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    data-ocid="home.name_input"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="quick-title">
                    Complaint Title <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="quick-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Brief title"
                    data-ocid="home.title_input"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="quick-state">State</Label>
                  <Input
                    id="quick-state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g. Maharashtra"
                    data-ocid="home.state_input"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="quick-district">District</Label>
                  <Input
                    id="quick-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Mumbai"
                    data-ocid="home.district_input"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="quick-desc">
                  Description <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="quick-desc"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe your grievance in detail..."
                  rows={4}
                  data-ocid="home.description_textarea"
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={fileComplaint.isPending}
                data-ocid="home.submit_button"
              >
                {fileComplaint.isPending ? "Submitting..." : "Submit Complaint"}
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* Public Feed */}
      <section className="bg-background py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-foreground mb-1">
            Recent Complaints
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Latest grievances filed by citizens across India
          </p>

          {feedLoading ? (
            <div className="space-y-3" data-ocid="home.feed_loading_state">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-card border border-border rounded-lg p-4"
                >
                  <Skeleton className="h-4 w-64 mb-2" />
                  <Skeleton className="h-3 w-40" />
                </div>
              ))}
            </div>
          ) : !feed?.length ? (
            <div
              className="bg-card border border-border rounded-xl p-10 text-center"
              data-ocid="home.feed_empty_state"
            >
              <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">
                No complaints filed yet. Be the first to file one.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {feed.map((item, idx) => (
                <div
                  key={item.complaintId}
                  className="bg-card border border-border rounded-lg p-4 flex items-center justify-between gap-4 hover:border-primary/30 transition-colors"
                  data-ocid={`home.feed_item.${idx + 1}`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-xs text-primary font-mono bg-primary/8 px-1.5 py-0.5 rounded">
                        {item.complaintId}
                      </code>
                    </div>
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {formatDate(item.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <PriorityBadge priority={item.priority} />
                    <StatusBadge status={item.status} />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 text-center">
            <Button asChild variant="outline" data-ocid="home.view_all_link">
              <Link to="/track">
                Track a Complaint <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
