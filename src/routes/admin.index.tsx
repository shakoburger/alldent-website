import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { LogOut, Search, RefreshCw, CheckCircle2, XCircle, CalendarCheck } from "lucide-react";
import { listAppointments, updateAppointmentStatus, adminLogout } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Appointments — ALLDENT Admin" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminDashboard,
});

type Status = "pending" | "confirmed" | "cancelled" | "completed";

const STATUS_STYLES: Record<Status, string> = {
  pending: "bg-amber-100 text-amber-900",
  confirmed: "bg-emerald-100 text-emerald-900",
  cancelled: "bg-rose-100 text-rose-900",
  completed: "bg-slate-200 text-slate-800",
};

function AdminDashboard() {
  const router = useRouter();
  const list = useServerFn(listAppointments);
  const update = useServerFn(updateAppointmentStatus);
  const logout = useServerFn(adminLogout);
  const qc = useQueryClient();

  const { data, isLoading, refetch, isFetching, error } = useQuery({
    queryKey: ["appointments"],
    queryFn: () => list(),
    retry: false,
  });

  const mut = useMutation({
    mutationFn: (vars: { id: string; status: Status }) => update({ data: vars }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appointments"] });
      toast.success("Status updated");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Update failed"),
  });

  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");

  const rows = useMemo(() => {
    const list = data?.appointments ?? [];
    return list.filter((a: any) => {
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        `${a.first_name} ${a.last_name}`.toLowerCase().includes(q) ||
        a.email?.toLowerCase().includes(q) ||
        a.phone?.toLowerCase().includes(q);
      const matchesDate = !date || a.preferred_date === date;
      const matchesStatus = statusFilter === "all" || a.status === statusFilter;
      return matchesQ && matchesDate && matchesStatus;
    });
  }, [data, search, date, statusFilter]);

  async function onLogout() {
    await logout();
    router.navigate({ to: "/admin/login" });
  }

  // If unauthorized, server redirects to /admin/login; surface error otherwise
  if (error) {
    router.navigate({ to: "/admin/login" });
    return null;
  }

  return (
    <div className="container-prose py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Admin</span>
          <h1 className="mt-2 font-display text-3xl md:text-4xl text-navy">Appointments</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {data?.appointments?.length ?? 0} total requests
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted transition"
          >
            <RefreshCw className={`size-4 ${isFetching ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-full bg-navy text-primary-foreground px-4 py-2 text-sm hover:bg-navy-soft transition"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px_220px]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email or phone…"
            className="w-full rounded-xl border border-border bg-card pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-navy"
          />
        </div>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-xl border border-border bg-card px-3 py-2.5 text-sm focus:outline-none focus:border-navy"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as Status | "all")}
          className="rounded-xl border border-border bg-card px-3 py-2.5 text-sm focus:outline-none focus:border-navy"
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Date / Time</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">Loading…</td></tr>
            )}
            {!isLoading && rows.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">No appointments found.</td></tr>
            )}
            {rows.map((a: any) => (
              <tr key={a.id} className="border-t border-border align-top">
                <td className="px-4 py-4">
                  <div className="font-medium text-navy">{a.first_name} {a.last_name}</div>
                  <div className="text-xs text-muted-foreground capitalize">{a.patient_type} patient</div>
                </td>
                <td className="px-4 py-4">
                  <div><a href={`mailto:${a.email}`} className="hover:text-navy">{a.email}</a></div>
                  <div className="text-xs text-muted-foreground"><a href={`tel:${a.phone}`}>{a.phone}</a></div>
                </td>
                <td className="px-4 py-4">
                  <div>{a.preferred_date}</div>
                  <div className="text-xs text-muted-foreground">{a.preferred_time}</div>
                </td>
                <td className="px-4 py-4">
                  <div>{a.service}</div>
                  {a.notes && <div className="text-xs text-muted-foreground line-clamp-2 max-w-xs">{a.notes}</div>}
                </td>
                <td className="px-4 py-4">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLES[a.status as Status] ?? STATUS_STYLES.pending}`}>
                    {a.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-1.5">
                    <ActBtn icon={CheckCircle2} label="Confirm" onClick={() => mut.mutate({ id: a.id, status: "confirmed" })} />
                    <ActBtn icon={CalendarCheck} label="Complete" onClick={() => mut.mutate({ id: a.id, status: "completed" })} />
                    <ActBtn icon={XCircle} label="Cancel" onClick={() => mut.mutate({ id: a.id, status: "cancelled" })} danger />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ActBtn({
  icon: Icon,
  label,
  onClick,
  danger,
}: {
  icon: any;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition ${
        danger
          ? "border-rose-200 text-rose-700 hover:bg-rose-50"
          : "border-border text-foreground/80 hover:bg-muted"
      }`}
    >
      <Icon className="size-3.5" /> {label}
    </button>
  );
}
