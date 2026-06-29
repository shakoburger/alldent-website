import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Lock } from "lucide-react";
import { adminLogin } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin — ALLDENT" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const router = useRouter();
  const login = useServerFn(adminLogin);
  const [pass, setPass] = useState("");
  const [err, setErr] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(false);
    const { ok } = await login({ data: { passcode: pass } });
    setBusy(false);
    if (ok) router.navigate({ to: "/admin" });
    else setErr(true);
  }

  return (
    <div className="min-h-[70vh] grid place-items-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 shadow-elegant">
        <div className="mx-auto size-12 rounded-full gradient-navy grid place-items-center text-primary-foreground">
          <Lock className="size-5" />
        </div>
        <h1 className="mt-5 text-center font-display text-2xl text-navy">Admin Access</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">Enter the admin passcode.</p>
        <input
          type="password"
          autoFocus
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="mt-6 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-navy focus:ring-4 focus:ring-[color-mix(in_oklab,var(--color-navy)_12%,transparent)]"
          placeholder="Passcode"
        />
        {err && <p className="mt-3 text-xs text-destructive text-center">Incorrect passcode.</p>}
        <button
          type="submit"
          disabled={busy || !pass}
          className="mt-5 w-full rounded-full bg-navy text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-navy-soft transition disabled:opacity-60"
        >
          {busy ? "Checking..." : "Enter"}
        </button>
      </form>
    </div>
  );
}
