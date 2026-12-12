"use client";
import Link from "next/link"; import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { toast as sonner } from "sonner"; import { AlertTriangle, Inbox } from "lucide-react";
import { ApiError, USE_MOCK, resetMock, rpc, view, type Role } from "@/lib/adapter";
import { cn } from "@/lib/utils";
import { buttonVariants, Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";

type ToastTone = "success" | "info" | "warn";
type ToastFn = (msg: string, tone?: ToastTone) => void;
const Ctx = createContext<{ role: Role; setRole: (r: Role) => void; toast: ToastFn }>({ role: "staff", setRole: () => {}, toast: () => {} });
export const useRole = () => useContext(Ctx);
export const useToast = () => useContext(Ctx).toast;
const NAV = [["/leads", "Lead Inbox", "💬"], ["/bookings", "Bookings", "📅"], ["/operations", "Service Queue", "🩺"], ["/lifecycle", "Customers", "👥"], ["/dashboard", "Owner Dashboard", "📊"]];
// Kelas animasi kartu (dipakai bersama <Card> shadcn di semua layar)
export const cardCls = "animate-rise p-3.5 transition-shadow duration-200 hover:shadow-md";

// Pesan sukses otomatis untuk setiap aksi (null = tidak perlu notifikasi, mis. hanya baca data)
function okMsg(name: string, a: any): string | null {
  switch (name) {
    case "capture_lead": return "Qualification complete — lead is now HOT 🔥";
    case "update_lead_status": return a.p_new_status === "won" ? "Lead converted — ready to book 🎉" : a.p_new_status === "lost" ? "Lead marked as lost" : a.p_clear_safety_flag ? "Safety flag cleared by manager ✅" : "Lead status updated";
    case "human_reply_lead": return "Reply sent — bot paused, you have the chat";
    case "create_appointment": return "Appointment booked ✅";
    case "record_deposit": return "Deposit verified — booking confirmed ✅";
    case "check_in": return "Patient checked in — added to the service queue";
    case "update_appointment_status": return a.p_action === "reschedule" ? "Appointment rescheduled — new confirmation sent ✅" : a.p_action === "no_show" ? "Marked as no-show" : "Appointment cancelled";
    case "update_visit_status": return `Moved to ${hum(a.p_new_status)}`;
    case "complete_checkout": return "Checkout complete — receipt issued 🧾";
    case "adjust_package": return "Package adjustment posted to the ledger";
    case "set_marketing_opt_in": return a.p_granted ? "Marketing opt-in granted" : "Marketing opt-in revoked";
    case "record_review": return a.p_rating >= 4 ? "Review recorded — Google link sent" : "Review recorded — manager alerted";
    case "manage_lifecycle_task": return a.p_action === "resolve_service_recovery" ? "Alert resolved ✅" : "Reminder snoozed";
    default: return null;
  }
}

export function Shell({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("manager"); const p = usePathname();
  const toast = useCallback<ToastFn>((msg, tone = "success") => { const o = { duration: 3200 }; if (tone === "warn") sonner.warning(msg, o); else if (tone === "info") sonner.info(msg, o); else sonner.success(msg, o); }, []);
  return (<Ctx.Provider value={{ role, setRole, toast }}>
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-1.5 border-b bg-white/80 px-4 py-2 backdrop-blur">
      <span className="mr-3 flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white shadow-sm">L</span>
        <b className="tracking-tight">Lumière <span className="font-normal text-muted-foreground">Aesthetic Clinic</span></b></span>
      {NAV.map(([h, l, i]) => <Link key={h} href={h} className={cn(buttonVariants({ variant: p === h ? "default" : "ghost", size: "sm" }), "text-sm", p !== h && "text-slate-600")}><span>{i}</span>{l}</Link>)}
      <span className="ml-auto flex items-center gap-2 text-xs">
        <Badge variant={USE_MOCK ? "amber" : "green"}>{USE_MOCK ? "● Demo data" : "● Live"}</Badge>
        <Select value={role} onValueChange={(v) => { setRole(v as Role); toast(`Switched role to ${v}`, "info"); }}>
          <SelectTrigger aria-label="Role" className="h-8 w-[10.5rem] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="staff">staff · Nadia</SelectItem><SelectItem value="manager">manager · Evelyn</SelectItem><SelectItem value="owner">owner · Dr. Ong</SelectItem></SelectContent></Select>
        {USE_MOCK && <Button variant="ghost" size="sm" className="text-slate-500" onClick={() => { resetMock(); location.reload(); }}>↺ reset</Button>}
      </span>
    </header><main className="mx-auto max-w-6xl p-4 md:p-6">{children}</main>
    <Toaster position="bottom-center" visibleToasts={3} richColors />
  </Ctx.Provider>);
}

export function useApi() {
  const { role, toast } = useRole(); const [err, setErr] = useState<unknown>(null);
  const run = async <T,>(f: () => Promise<T>) => { setErr(null); try { return await f(); } catch (e) { setErr(e); } };
  return { role, err, setErr,
    rpc: async (n: string, a: any = {}) => { const r = await run(() => rpc(role, n, a)); if (r) { const m = okMsg(n, a); if (m) toast(m); } return r; },
    view: (n: string, q = "") => run(() => view(role, n, q)) };
}

export const Empty = ({ children }: { children: ReactNode }) => <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-8 text-center text-sm text-muted-foreground"><Inbox className="mx-auto mb-2 h-7 w-7 text-slate-400" />{children}</div>;
export const SkeletonList = ({ n = 3 }: { n?: number }) => <div className="space-y-2">{Array.from({ length: n }, (_, i) => <Skeleton key={i} className="h-20 rounded-xl bg-slate-200/70" />)}</div>;
const FRIENDLY: Record<string, string> = {
  SLOT_CONFLICT: "That time was just taken — the doctor, device or room is already booked. Please pick another slot.",
  SAFETY_CLEARANCE_REQUIRED: "Booking blocked: this patient needs clearance from the Clinic Manager first.",
  INSUFFICIENT_BALANCE: "Not enough sessions left on this package. Collect normal payment or renew the package.",
  ROLE_NOT_ALLOWED: "Only a Clinic Manager or Owner can do this. Switch role to continue.",
  REASON_REQUIRED: "Please enter a reason — every ledger adjustment must be explained.",
};
export function ErrBox({ e }: { e: unknown }) {
  const [open, setOpen] = useState(true);
  useEffect(() => { setOpen(true); if (!e) return; const t = setTimeout(() => setOpen(false), 6000); return () => clearTimeout(t); }, [e]);
  if (!e || !open) return null; const a = e as ApiError;
  const text = FRIENDLY[a.msg] ?? a.msg ?? (e as Error).message;
  return <Alert variant="destructive" data-code={a.code} onClick={() => setOpen(false)} className="animate-toast fixed bottom-16 right-4 z-[70] max-w-sm cursor-pointer bg-red-50 text-xs shadow-lg">
    <AlertTriangle className="h-4 w-4" /><AlertDescription><b>{text}</b>{a.hint && FRIENDLY[a.msg] === undefined ? <p className="mt-1">{a.hint}</p> : null}</AlertDescription></Alert>;
}
export const hum = (s?: string | null) => (s ? s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()) : "");
const SRC: Record<string, string> = { meta_ads_ig: "Instagram Ads", whatsapp: "WhatsApp", referral: "Referral" };
export const src = (s: string) => SRC[s] ?? hum(s);
export const myt = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", hour12: false });
export const myr = (n: number) => `RM${n.toLocaleString("en-MY", { minimumFractionDigits: 2 })}`;
