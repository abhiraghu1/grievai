import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, LogIn, Shield } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { Role } from "../types";

export default function Login() {
  const { isLoggedIn, profile, isLoading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn && !isLoading) {
      if (!profile) {
        navigate({ to: "/register" });
      } else if (profile.role === Role.admin || profile.role === Role.officer) {
        navigate({ to: "/admin" });
      } else {
        navigate({ to: "/dashboard" });
      }
    }
  }, [isLoggedIn, profile, isLoading, navigate]);

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm">
        {/* Card */}
        <div
          className="bg-card border border-border rounded-2xl p-8 shadow-card text-center"
          data-ocid="login.card"
        >
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-9 h-9 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold font-display text-foreground mb-1">
            Welcome to GrievAI
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            Sign in with Internet Identity to manage your complaints and
            profile.
          </p>

          {isLoading ? (
            <div
              className="flex items-center justify-center gap-2 text-muted-foreground"
              data-ocid="login.loading_state"
            >
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">Checking session...</span>
            </div>
          ) : (
            <Button
              type="button"
              size="lg"
              className="w-full font-semibold"
              onClick={login}
              data-ocid="login.login_button"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In with Internet Identity
            </Button>
          )}

          <p className="mt-6 text-xs text-muted-foreground">
            Internet Identity provides secure, privacy-preserving authentication
            on the Internet Computer.
          </p>
        </div>

        <div className="mt-6 bg-muted/40 border border-border rounded-xl px-5 py-4">
          <h3 className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
            Why Internet Identity?
          </h3>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li className="flex items-start gap-1.5">
              <span className="text-primary mt-0.5">✓</span> No passwords to
              remember
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-primary mt-0.5">✓</span> Biometric or
              device-based authentication
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-primary mt-0.5">✓</span> Your identity stays
              private
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
