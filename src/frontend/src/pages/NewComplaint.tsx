import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { useFileComplaint } from "../hooks/useBackend";
import type { Priority } from "../types";
import type { ComplaintInput } from "../types";

const LANGUAGES = [
  "English",
  "Hindi",
  "Bengali",
  "Telugu",
  "Marathi",
  "Tamil",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi",
];
const PRIORITIES = [
  { value: "low", label: "Low — General feedback" },
  { value: "medium", label: "Medium — Needs attention" },
  { value: "high", label: "High — Urgent issue" },
  { value: "critical", label: "Critical — Emergency" },
];

export default function NewComplaint() {
  const navigate = useNavigate();
  const fileComplaint = useFileComplaint();

  const [citizenName, setCitizenName] = useState("");
  const [citizenMobile, setCitizenMobile] = useState("");
  const [citizenState, setCitizenState] = useState("");
  const [citizenDistrict, setCitizenDistrict] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("English");
  const [priority, setPriority] = useState<Priority>("medium" as Priority);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  useEffect(() => {
    if (successId) {
      const t = setTimeout(() => navigate({ to: "/track" }), 5000);
      return () => clearTimeout(t);
    }
  }, [successId, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!citizenName.trim() || !title.trim() || !description.trim()) {
      setErrorMsg("Name, title, and description are required.");
      return;
    }
    if (title.length > 500) {
      setErrorMsg("Title must be under 500 characters.");
      return;
    }
    if (description.length > 5000) {
      setErrorMsg("Description must be under 5000 characters.");
      return;
    }
    const input: ComplaintInput = {
      citizenName: citizenName.trim(),
      citizenMobile: citizenMobile.trim() || undefined,
      citizenState: citizenState.trim() || undefined,
      citizenDistrict: citizenDistrict.trim() || undefined,
      title: title.trim(),
      description: description.trim(),
      language,
    };
    const result = await fileComplaint.mutateAsync(input);
    if (result.__kind__ === "ok") {
      setSuccessId(result.ok);
    } else {
      setErrorMsg(result.err);
    }
  }

  if (successId) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
        <div
          className="bg-card border border-emerald-200 rounded-2xl p-10 text-center max-w-md w-full shadow-card"
          data-ocid="new_complaint.success_state"
        >
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Complaint Filed!
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Your grievance has been registered successfully.
          </p>
          <div className="bg-card border border-emerald-200 rounded-xl px-6 py-4 mb-6">
            <p className="text-xs text-muted-foreground mb-1">
              Your Complaint ID
            </p>
            <p className="text-2xl font-bold font-mono text-primary tracking-wider">
              {successId}
            </p>
          </div>
          <p className="text-xs text-muted-foreground mb-5">
            Save this ID to track your complaint status. Redirecting to track
            page in 5s...
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              variant="outline"
              asChild
              data-ocid="new_complaint.file_another_button"
            >
              <Link to="/complaint/new" onClick={() => setSuccessId(null)}>
                File Another
              </Link>
            </Button>
            <Button asChild data-ocid="new_complaint.track_button">
              <Link to="/track">Track Complaint</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display text-foreground mb-1">
          File a Complaint
        </h1>
        <p className="text-muted-foreground">
          Submit your grievance to the appropriate government authority.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-5"
        data-ocid="new_complaint.form"
      >
        {errorMsg && (
          <div
            className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
            data-ocid="new_complaint.error_state"
          >
            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-700">{errorMsg}</p>
          </div>
        )}

        {/* Section: Citizen Info */}
        <div>
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
            Your Information
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label htmlFor="nc-name">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="nc-name"
                value={citizenName}
                onChange={(e) => setCitizenName(e.target.value)}
                placeholder="Your full name"
                data-ocid="new_complaint.name_input"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="nc-mobile">Mobile Number</Label>
              <Input
                id="nc-mobile"
                type="tel"
                value={citizenMobile}
                onChange={(e) => setCitizenMobile(e.target.value)}
                placeholder="+91 98765 43210"
                data-ocid="new_complaint.mobile_input"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="nc-state">State</Label>
              <Input
                id="nc-state"
                value={citizenState}
                onChange={(e) => setCitizenState(e.target.value)}
                placeholder="e.g. Maharashtra"
                data-ocid="new_complaint.state_input"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="nc-district">District</Label>
              <Input
                id="nc-district"
                value={citizenDistrict}
                onChange={(e) => setCitizenDistrict(e.target.value)}
                placeholder="e.g. Mumbai"
                data-ocid="new_complaint.district_input"
              />
            </div>
          </div>
        </div>

        {/* Section: Complaint Details */}
        <div>
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
            Complaint Details
          </h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="nc-title">
                Complaint Title <span className="text-destructive">*</span>
                <span className="text-xs text-muted-foreground ml-1">
                  ({title.length}/500)
                </span>
              </Label>
              <Input
                id="nc-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={500}
                placeholder="Brief, clear title of the issue"
                data-ocid="new_complaint.title_input"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="nc-desc">
                Description <span className="text-destructive">*</span>
                <span className="text-xs text-muted-foreground ml-1">
                  ({description.length}/5000)
                </span>
              </Label>
              <Textarea
                id="nc-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={5000}
                rows={6}
                placeholder="Describe the issue in detail — location, people affected, what you've tried..."
                data-ocid="new_complaint.description_textarea"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger data-ocid="new_complaint.language_select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Priority</Label>
                <Select
                  value={priority}
                  onValueChange={(v) => setPriority(v as Priority)}
                >
                  <SelectTrigger data-ocid="new_complaint.priority_select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p.value} value={p.value}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <Button
            type="submit"
            size="lg"
            className="w-full font-semibold"
            disabled={fileComplaint.isPending}
            data-ocid="new_complaint.submit_button"
          >
            {fileComplaint.isPending ? (
              "Submitting..."
            ) : (
              <>
                <FileText className="w-4 h-4 mr-2" /> Submit Complaint
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">
            By submitting, you confirm this complaint is genuine and accurate.
          </p>
        </div>
      </form>
    </div>
  );
}
