"use client";
import Link from "next/link"; import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ApiError, USE_MOCK, resetMock, rpc, view, type Role } from "@/lib/adapter";

const Ctx = createContext<{ role: Role; setRole: (r: Role) => void }>({ role: "staff", setRole: () => {} });
export const useRole = () => useContext(Ctx);
const NAV = [["/leads", "Lead Inbox"], ["/bookings", "Bookings"], ["/operations", "Service Queue"], ["/lifecycle", "Customers"], ["/dashboard", "Owner Dashboard"]];

export function Shell({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("manager"); const p = usePathname();
  return (<Ctx.Provider value={{ role, setRole }}>
    <header className="flex flex-wrap items-center gap-2 border-b bg-white px-4 py-2">
      <b className="mr-2">Lumière Aesthetic Clinic</b>
      {NAV.map(([h, l]) => <Link key={h} href={h} className={`rounded px-2 py-1 text-sm ${p === h ? "bg-slate-800 text-white" : "hover:bg-slate-100"}`}>{l}</Link>)}
      <span className="ml-auto flex items-center gap-2 text-xs">
        <span className={`rounded px-1.5 py-0.5 ${USE_MOCK ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`}>{USE_MOCK ? "Demo data" : "Live"}</span>
        <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="rounded border px-1 py-0.5">
          <option value="staff">staff · Nadia</option><option value="manager">manager · Evelyn</option><option value="owner">owner · Dr. Ong</option></select>
        {USE_MOCK && <button className="underline" onClick={() => { resetMock(); location.reload(); }}>reset</button>}
      </span>
    </header><main className="mx-auto max-w-6xl p-4">{children}</main></Ctx.Provider>);
}

export function useApi() {
  const { role } = useRole(); const [err, setErr] = useState<unknown>(null);
  const run = async <T,>(f: () => Promise<T>) => { setErr(null); try { return await f(); } catch (e) { setErr(e); } };
  return { role, err, setErr,
    rpc: (n: string, a: any = {}) => run(() => rpc(role, n, a)),
    view: (n: string, q = "") => run(() => view(role, n, q)) };
}

const TONES: Record<string, string> = { slate: "bg-slate-100 text-slate-700", red: "bg-red-100 text-red-700", green: "bg-green-100 text-green-700", amber: "bg-amber-100 text-amber-800", blue: "bg-blue-100 text-blue-700" };
export const Badge = ({ children, tone = "slate" }: { children: ReactNode; tone?: string }) => <span className={`rounded px-1.5 py-0.5 text-xs font-medium ${TONES[tone]}`}>{children}</span>;
export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`rounded-lg border bg-white p-3 shadow-sm ${className}`}>{children}</div>;
export const Btn = ({ className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button {...p} className={`rounded bg-slate-800 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-700 disabled:opacity-40 ${className}`} />;
export const Empty = ({ children }: { children: ReactNode }) => <p className="rounded border border-dashed p-6 text-center text-sm text-slate-500">{children}</p>;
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
  return <div role="alert" data-code={a.code} onClick={() => setOpen(false)} className="fixed right-4 top-16 z-50 max-w-sm cursor-pointer rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-800 shadow-lg"><b>{text}</b>{a.hint && FRIENDLY[a.msg] === undefined ? <p className="mt-1">{a.hint}</p> : null}</div>;
}
export const hum = (s?: string | null) => (s ? s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()) : "");
const SRC: Record<string, string> = { meta_ads_ig: "Instagram Ads", whatsapp: "WhatsApp", referral: "Referral" };
export const src = (s: string) => SRC[s] ?? hum(s);
export const myt = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", hour12: false });
export const myr = (n: number) => `RM${n.toLocaleString("en-MY", { minimumFractionDigits: 2 })}`;
