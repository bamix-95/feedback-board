import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, LayoutDashboard } from "lucide-react";
import useAuthStore from "../../stores/auth.store";
import Button from "../ui/Button";
import { useLogout } from "../../hooks/useAuth";

const navLinks = [
  { label: "Boards", to: "/boards" },
  { label: "Dashboard", to: "/dashboard" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { signOut, isLoading } = useLogout();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const close = () => setIsOpen(false);
  const firstName = user?.name?.split(" ")[0];

  return (
    <header className="w-full border-b border-border bg-surface sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={close}
          className="flex items-center gap-2 font-black text-lg text-foreground"
        >
          <LayoutDashboard size={20} className="text-primary" />
          TrackIt
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {isAuthenticated &&
            navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`text-sm font-medium transition-colors ${
                  isActive(to)
                    ? "text-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted font-medium">
                Hi, {firstName}
              </span>
              <Button
                label="Sign out"
                isLoading={isLoading}
                onClick={signOut}
                className="bg-surface-raised! text-foreground! hover:bg-surface-overlay! border border-border text-sm px-4 py-2 rounded-lg font-semibold transition-colors"
              />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                Sign in
              </Link>
              <Link to="/register">
                <Button label="Get Started" />
              </Link>
            </div>
          )}
        </div>

        <button
          className="md:hidden text-foreground outline-none"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-4 flex flex-col gap-4">
          {isAuthenticated &&
            navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                onClick={close}
                className={`text-sm font-medium transition-colors ${
                  isActive(to)
                    ? "text-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}

          <div className="border-t border-border pt-4 flex flex-col gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted font-medium">
                  Hi, {firstName}
                </span>
                <Button
                  label="Sign out"
                  isLoading={isLoading}
                  onClick={() => {
                    signOut();
                    close();
                  }}
                  className="bg-surface-raised! text-foreground! hover:bg-surface-overlay! border border-border"
                />
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={close}
                  className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                >
                  Sign in
                </Link>
                <Link to="/register" onClick={close}>
                  <Button label="Get Started" className="w-full" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
