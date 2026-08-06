import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Cake, Lock } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Login — Golden Bakery" },
      { name: "description", content: "Staff login for the Golden Bakery management dashboard." },
      { property: "og:title", content: "Admin Login — Golden Bakery" },
      { property: "og:description", content: "Golden Bakery staff dashboard access." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (email === "admin@goldenbakery.et" && password === "golden123") {
      window.localStorage.setItem("gb-admin", "1");
      navigate({ to: "/admin/dashboard" });
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="w-full max-w-md rounded-[2rem] border border-border bg-card p-8 shadow-soft">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/25">
            <Cake className="h-5 w-5 text-accent-foreground" />
          </span>
          <div>
            <p className="font-display text-lg font-semibold">Golden Bakery</p>
            <p className="text-xs text-muted-foreground">Admin Dashboard</p>
          </div>
        </div>

        <h1 className="mt-8 font-display text-2xl font-semibold">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your staff credentials to manage orders and products.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-medium">Email</span>
            <input
              name="email"
              type="email"
              required
              defaultValue="admin@goldenbakery.et"
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Password</span>
            <input
              name="password"
              type="password"
              required
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </label>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            <Lock className="h-4 w-4" /> Login
          </button>
        </form>

        <p className="mt-6 rounded-xl bg-secondary p-3 text-xs text-muted-foreground">
          Demo credentials — admin@goldenbakery.et / golden123
        </p>
      </div>
    </div>
  );
}
