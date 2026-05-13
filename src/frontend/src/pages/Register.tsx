import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useRegisterUser } from "../hooks/useBackend";

export default function Register() {
  const { isLoggedIn, isLoading } = useAuth();
  const navigate = useNavigate();
  const registerUser = useRegisterUser();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      navigate({ to: "/login" });
    }
  }, [isLoggedIn, isLoading, navigate]);

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => navigate({ to: "/dashboard" }), 2000);
      return () => clearTimeout(t);
    }
  }, [success, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Name and email are required.");
      return;
    }
    const result = await registerUser.mutateAsync({
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim() || null,
    });
    if (result.__kind__ === "ok") {
      setSuccess(true);
    } else {
      setErrorMsg(result.err);
    }
  }

  if (success) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
        <div
          className="bg-card border border-emerald-200 rounded-2xl p-10 text-center max-w-sm w-full shadow-card"
          data-ocid="register.success_state"
        >
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-foreground mb-2">
            Registration Successful!
          </h2>
          <p className="text-sm text-muted-foreground">
            Redirecting to your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm">
        <div
          className="bg-card border border-border rounded-2xl p-8 shadow-card"
          data-ocid="register.card"
        >
          <div className="flex justify-center mb-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <UserPlus className="w-7 h-7 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold font-display text-foreground text-center mb-1">
            Create Profile
          </h1>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Complete your GrievAI citizen profile
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
            data-ocid="register.form"
          >
            {errorMsg && (
              <div
                className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                data-ocid="register.error_state"
              >
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700">{errorMsg}</p>
              </div>
            )}
            <div className="space-y-1">
              <Label htmlFor="reg-name">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="reg-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rajesh Kumar"
                data-ocid="register.name_input"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="reg-email">
                Email Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                data-ocid="register.email_input"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="reg-mobile">
                Mobile Number{" "}
                <span className="text-muted-foreground text-xs">
                  (optional)
                </span>
              </Label>
              <Input
                id="reg-mobile"
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98765 43210"
                data-ocid="register.mobile_input"
              />
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={registerUser.isPending}
              data-ocid="register.submit_button"
            >
              {registerUser.isPending
                ? "Creating Profile..."
                : "Create Profile"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
