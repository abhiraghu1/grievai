import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ChevronDown,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Role } from "../types";

const roleBadgeClass: Record<Role, string> = {
  [Role.admin]: "bg-red-100 text-red-700 border border-red-200",
  [Role.officer]: "bg-indigo-100 text-indigo-700 border border-indigo-200",
  [Role.citizen]: "bg-emerald-100 text-emerald-700 border border-emerald-200",
};

const roleLabel: Record<Role, string> = {
  [Role.admin]: "Admin",
  [Role.officer]: "Officer",
  [Role.citizen]: "Citizen",
};

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isLoggedIn, profile, login, logout } = useAuth();
  const router = useRouter();

  const currentPath = router.state.location.pathname;

  const navLinks = [
    { label: "Home", path: "/", icon: null },
    { label: "File Complaint", path: "/complaint/new", icon: FileText },
    { label: "Track Complaint", path: "/track", icon: Search },
    ...(isLoggedIn
      ? [{ label: "My Dashboard", path: "/dashboard", icon: LayoutDashboard }]
      : []),
    ...(profile?.role === Role.admin || profile?.role === Role.officer
      ? [{ label: "Admin Panel", path: "/admin", icon: Shield }]
      : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              data-ocid="layout.logo_link"
            >
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-sm">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="leading-tight">
                <span className="text-lg font-bold text-primary tracking-tight font-display">
                  GrievAI
                </span>
                <p className="text-[10px] text-muted-foreground leading-none hidden sm:block">
                  Civic Grievance Redressal
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                    currentPath === link.path
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted"
                  }`}
                  data-ocid={`nav.${link.label.toLowerCase().replace(/ /g, "_")}_link`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden md:flex items-center gap-3">
              {isLoggedIn && profile ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-muted transition-colors"
                      data-ocid="nav.user_menu_trigger"
                    >
                      <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center text-primary font-semibold text-xs">
                        {profile.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-foreground max-w-[100px] truncate">
                        {profile.name}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${roleBadgeClass[profile.role]}`}
                      >
                        {roleLabel[profile.role]}
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-48"
                    data-ocid="nav.user_dropdown_menu"
                  >
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" data-ocid="nav.dashboard_menu_item">
                        My Dashboard
                      </Link>
                    </DropdownMenuItem>
                    {(profile.role === Role.admin ||
                      profile.role === Role.officer) && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" data-ocid="nav.admin_menu_item">
                          Admin Panel
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      className="text-destructive focus:text-destructive"
                      data-ocid="nav.logout_button"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  type="button"
                  onClick={login}
                  className="bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-sm"
                  size="sm"
                  data-ocid="nav.login_button"
                >
                  Sign In
                </Button>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              data-ocid="nav.mobile_menu_toggle"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2"
            data-ocid="nav.mobile_menu"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    currentPath === link.path
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted"
                  }`}
                  data-ocid={`nav.mobile_${link.label.toLowerCase().replace(/ /g, "_")}_link`}
                >
                  {link.icon && <link.icon className="w-4 h-4" />}
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-border">
              {isLoggedIn ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  data-ocid="nav.mobile_logout_button"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign out
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white"
                  onClick={() => {
                    login();
                    setMobileOpen(false);
                  }}
                  data-ocid="nav.mobile_login_button"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer
        className="bg-card border-t border-border"
        data-ocid="layout.footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary/15 flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="text-sm font-semibold text-foreground">
                GrievAI
              </span>
              <span className="text-xs text-muted-foreground">
                — Civic Grievance Redressal Mechanism
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
