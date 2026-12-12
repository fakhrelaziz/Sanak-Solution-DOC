"use client";
import { useCallback, useEffect, useState } from "react";
import { Badge, Btn, Card, ErrBox, hum, myt, useApi } from "@/components/shell";

const DAY = "2026-12-18"; const SVC = "33333333-3333-4333-8333-333333333301";
const mins = (iso: string) => +iso.slice(11, 13) * 60 + +iso.slice(14, 16);
const pct = (m: number) => `${((m - 600) / 120) * 100}%`;
export default function Bookings() {
  const { err, rpc, view } = useApi();
  const [av, setAv] = useState<any>(null); const [appts, setAppts] = useState<any[]>([]); const [leads, setLeads] = useState<any[]>([]);
  const [slot, setSlot] = useState<any>(null); const [contact, setContact] = useState(""); const [dep, setDep] = useState(true);
  const load = useCallback(async () => { setAv((await rpc("get_availability", { p_service_id: SVC, p_date: DAY })) ?? null);
    setAppts((await view("appointments")) ?? []); setLeads((await view("leads")) ?? []); }, []);
  useEffect(() => { load(); }, [load]);
  const act = async (n: string, a: any) => { if (await rpc(n, a)) await load(); };
  const book = async () => { if (await rpc("create_appointment", { p_contact_id: contact, p_service_id: SVC, p_prep_start_at: slot.prep_start_at, p_require_deposit: dep, p_attribution_source: "meta_ads_ig" })) { setSlot(null); await load(); } };
  const live = appts.filter((a) => a.status !== "cancelled");
  const resources = av?.slots?.[0]?.allocated_resources ?? [];
  return (<div className="space-y-4"><h1 className="font-semibold">Booking & Capacity — Fri 18 Dec 2026</h1><ErrBox e={err} />
    <Card><div className="mb-1 flex gap-2 text-xs"><Badge tone="amber">30m Prep</Badge><Badge tone="green">20m Core</Badge><span className="text-slate-500">dashed = available · solid = booked · click any block to book (try a booked one to see double-booking protection)</span></div>
      {!av ? <p className="text-sm text-slate-500">Loading…</p> : <div className="space-y-1">{resources.map((r: any) => <div key={r.resource_id} className="flex items-center gap-2">
        <span className="w-40 shrink-0 text-xs">{r.name}</span>
        <div className="relative h-8 flex-1 rounded bg-slate-100">{av.slots.map((s: any) => {
          const prep = r.phase === "prep_numbing"; const a = prep ? mins(s.prep_start_at) : mins(s.core_start_at); const b = prep ? mins(s.prep_end_at) : mins(s.core_end_at);
          const booked = live.some((x) => x.prep_start_at === s.prep_start_at);
          return <button key={s.slot_id} onClick={() => setSlot(s)} title={booked ? "Already booked — click to test double-booking protection" : "Available"} style={{ left: pct(a), width: `${((b - a) / 120) * 100}%` }}
            className={`absolute top-1 h-6 rounded text-[10px] ${booked ? (prep ? "bg-amber-400" : "bg-green-500") + " text-white" : "border border-dashed border-slate-400 bg-white hover:bg-slate-50"}`}>{booked ? "booked" : ""}</button>; })}</div></div>)}
        <div className="ml-[10.5rem] flex justify-between text-[10px] text-slate-400"><span>10:00</span><span>11:00</span><span>12:00</span></div></div>}</Card>
    {slot && <Card><b className="text-sm">New Booking — Pico Laser @ {slot.prep_start_at.slice(11, 16)}</b>
      <div className="my-2 flex flex-wrap items-center gap-2 text-xs"><select value={contact} onChange={(e) => setContact(e.target.value)} className="rounded border p-1"><option value="">Select contact…</option>
        {leads.map((l) => <option key={l.id} value={l.contact_id}>{l.contact.full_name}</option>)}</select>
        <label><input type="checkbox" checked={dep} onChange={(e) => setDep(e.target.checked)} /> Require RM100 deposit (held for 4 hours)</label>
        <Btn disabled={!contact} onClick={book}>Book</Btn><Btn className="!bg-slate-400" onClick={() => setSlot(null)}>Close</Btn></div>
      {leads.length === 0 && <p className="text-xs text-slate-500">No contacts — simulate an inbound lead in Leads first.</p>}</Card>}
    <div className="space-y-2">{appts.length === 0 && <p className="text-sm text-slate-500">No appointments yet.</p>}
      {appts.map((a) => <Card key={a.appointment_id}><div className="flex flex-wrap items-center gap-2"><b>{a.contact_name}</b><span className="text-xs">{a.prep_start_at.slice(11, 16)}</span>
        <Badge tone={a.status === "confirmed" ? "green" : a.status === "pending_deposit" ? "amber" : a.status === "checked_in" ? "blue" : "slate"}>{hum(a.status)}</Badge>
        {a.status === "pending_deposit" && <Badge tone="amber">Deposit held until {myt(a.deposit_expires_at)}</Badge>}
        {a.reminders && a.reminders.map((r: string) => <Badge key={r}>WA reminder {r.split(" ")[0]}</Badge>)}
        <span className="ml-auto flex gap-1">
          {a.status === "pending_deposit" && <Btn onClick={() => act("record_deposit", { p_appointment_id: a.appointment_id, p_amount_myr: 100, p_payment_method: "duitnow_qr" })}>Verify Deposit</Btn>}
          {a.status === "confirmed" && <Btn className="!bg-green-700" onClick={() => act("check_in", { p_appointment_id: a.appointment_id, p_idempotency_key: `chk_apt_${a.appointment_id}` })}>Check-In</Btn>}
          {["pending_deposit", "confirmed"].includes(a.status) && <><Btn className="!bg-slate-500" onClick={() => act("update_appointment_status", { p_appointment_id: a.appointment_id, p_action: "cancel", p_reason: "Client request" })}>Cancel</Btn>
            <Btn className="!bg-slate-500" onClick={() => act("update_appointment_status", { p_appointment_id: a.appointment_id, p_action: "no_show" })}>No-Show</Btn></>}</span></div></Card>)}</div></div>);
}
