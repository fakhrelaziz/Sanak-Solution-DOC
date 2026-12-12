"use client";
import { useCallback, useEffect, useState } from "react";
import { CalendarClock } from "lucide-react";
import { Badge } from "@/components/ui/badge"; import { Button } from "@/components/ui/button"; import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox"; import { Input } from "@/components/ui/input"; import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AsyncButton } from "@/components/async-button";
import { ErrBox, cardCls, hum, myt, useApi } from "@/components/shell";
import { cn } from "@/lib/utils";

const DAY = "2026-12-18"; const SVC = "33333333-3333-4333-8333-333333333301";
const mins = (iso: string) => +iso.slice(11, 13) * 60 + +iso.slice(14, 16);
const pct = (m: number) => `${((m - 600) / 120) * 100}%`;
export default function Bookings() {
  const { err, rpc, view } = useApi();
  const [av, setAv] = useState<any>(null); const [appts, setAppts] = useState<any[]>([]); const [leads, setLeads] = useState<any[]>([]);
  const [slot, setSlot] = useState<any>(null); const [contact, setContact] = useState(""); const [dep, setDep] = useState(true);
  const [rs, setRs] = useState<any>(null); const [rsSlot, setRsSlot] = useState<any>(null); const [rsReason, setRsReason] = useState(""); // dialog Reschedule (FR-02-09)
  const load = useCallback(async () => { setAv((await rpc("get_availability", { p_service_id: SVC, p_date: DAY })) ?? null);
    setAppts((await view("appointments")) ?? []); setLeads((await view("leads")) ?? []); }, []);
  useEffect(() => { load(); }, [load]);
  const act = async (n: string, a: any) => { if (await rpc(n, a)) await load(); };
  const book = async () => { if (await rpc("create_appointment", { p_contact_id: contact, p_service_id: SVC, p_prep_start_at: slot.prep_start_at, p_require_deposit: dep, p_attribution_source: "meta_ads_ig" })) { setSlot(null); await load(); } };
  const openReschedule = (a: any) => { setRs(a); setRsSlot(null); setRsReason(""); };
  const reschedule = async () => { // bentrok (PT409) → dialog tetap terbuka, booking lama tidak berubah
    if (await rpc("update_appointment_status", { p_appointment_id: rs.appointment_id, p_action: "reschedule", p_new_prep_start_at: rsSlot.prep_start_at, p_reason: rsReason || null })) { setRs(null); await load(); } };
  const live = appts.filter((a) => a.status !== "cancelled");
  const resources = av?.slots?.[0]?.allocated_resources ?? [];
  const bookedAt = (iso: string) => live.some((x) => x.prep_start_at === iso);
  return (<div className="space-y-4"><h1 className="text-lg font-semibold tracking-tight">Booking & Capacity — Fri 18 Dec 2026</h1><ErrBox e={err} />
    <Card className={cardCls}><div className="mb-1 flex flex-wrap gap-2 text-xs"><Badge variant="amber">30m Prep</Badge><Badge variant="green">20m Core</Badge><span className="text-muted-foreground">dashed = available · solid = booked · click any block to book (try a booked one to see double-booking protection)</span></div>
      {!av ? <p className="text-sm text-muted-foreground">Loading…</p> : <div className="space-y-1">{resources.map((r: any) => <div key={r.resource_id} className="flex items-center gap-2">
        <span className="w-40 shrink-0 text-xs">{r.name}</span>
        <div className="relative h-8 flex-1 rounded bg-slate-100">{av.slots.map((s: any) => {
          const prep = r.phase === "prep_numbing"; const a = prep ? mins(s.prep_start_at) : mins(s.core_start_at); const b = prep ? mins(s.prep_end_at) : mins(s.core_end_at);
          const booked = bookedAt(s.prep_start_at);
          return <button key={s.slot_id} onClick={() => setSlot(s)} title={booked ? "Already booked — click to test double-booking protection" : "Available"} style={{ left: pct(a), width: `${((b - a) / 120) * 100}%` }}
            className={cn("absolute top-1 h-6 rounded text-[10px] transition duration-150 hover:z-10 hover:scale-y-110 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              booked ? (prep ? "bg-amber-400" : "bg-emerald-500") + " text-white" : "border border-dashed border-slate-400 bg-white hover:border-primary hover:bg-indigo-50")}>{booked ? "booked" : ""}</button>; })}</div></div>)}
        <div className="ml-[10.5rem] flex justify-between text-[10px] text-slate-400"><span>10:00</span><span>11:00</span><span>12:00</span></div></div>}</Card>

    <Dialog open={!!slot} onOpenChange={(o) => !o && setSlot(null)}><DialogContent className="max-w-md">
      <DialogHeader><DialogTitle>New Booking</DialogTitle><DialogDescription>Pico Laser @ {slot?.prep_start_at.slice(11, 16)}</DialogDescription></DialogHeader>
      <div className="space-y-3 text-sm">
        <Select value={contact} onValueChange={setContact}><SelectTrigger aria-label="Contact"><SelectValue placeholder="Select contact…" /></SelectTrigger>
          <SelectContent>{leads.map((l) => <SelectItem key={l.id} value={l.contact_id}>{l.contact.full_name}</SelectItem>)}</SelectContent></Select>
        <div className="flex items-center gap-2"><Checkbox id="dep" checked={dep} onCheckedChange={(v) => setDep(v === true)} /><Label htmlFor="dep" className="cursor-pointer text-xs font-normal">Require RM100 deposit (held for 4 hours)</Label></div>
        {leads.length === 0 && <p className="text-xs text-muted-foreground">No contacts — simulate an inbound lead in Leads first.</p>}</div>
      <DialogFooter className="gap-2 sm:gap-0"><Button variant="secondary" size="sm" onClick={() => setSlot(null)}>Close</Button><AsyncButton disabled={!contact} onClick={book}>Book</AsyncButton></DialogFooter>
    </DialogContent></Dialog>

    <Dialog open={!!rs} onOpenChange={(o) => !o && setRs(null)}><DialogContent className="max-w-md">
      <DialogHeader><DialogTitle>Reschedule — {rs?.contact_name}</DialogTitle><DialogDescription>Currently {rs?.prep_start_at.slice(11, 16)}. The 4 resource locks are swapped atomically; if the new slot is taken, the original booking stays unchanged.</DialogDescription></DialogHeader>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">{(av?.slots ?? []).map((s: any) => { const cur = s.prep_start_at === rs?.prep_start_at; const booked = !cur && bookedAt(s.prep_start_at);
          return <Button key={s.slot_id} type="button" disabled={cur} variant={rsSlot?.slot_id === s.slot_id ? "default" : "outline"} onClick={() => setRsSlot(s)} className="h-auto flex-col gap-0 py-2" aria-pressed={rsSlot?.slot_id === s.slot_id}>
            <b>{s.prep_start_at.slice(11, 16)}</b><span className="text-[10px] font-normal opacity-80">{cur ? "current" : booked ? "booked — test conflict" : "available"}</span></Button>; })}</div>
        <Input value={rsReason} onChange={(e) => setRsReason(e.target.value)} placeholder="Reason (optional)" className="text-xs" aria-label="Reason" /></div>
      <DialogFooter className="gap-2 sm:gap-0"><Button variant="secondary" size="sm" onClick={() => setRs(null)}>Close</Button><AsyncButton disabled={!rsSlot} onClick={reschedule}>Confirm reschedule</AsyncButton></DialogFooter>
    </DialogContent></Dialog>

    <div className="space-y-2">{appts.length === 0 && <p className="text-sm text-muted-foreground">No appointments yet.</p>}
      {appts.map((a) => <Card key={a.appointment_id} className={cardCls}><div className="flex flex-wrap items-center gap-2"><b>{a.contact_name}</b><span className="text-xs">{a.prep_start_at.slice(11, 16)}</span>
        <Badge variant={a.status === "confirmed" ? "green" : a.status === "pending_deposit" ? "amber" : a.status === "checked_in" ? "blue" : "secondary"}>{hum(a.status)}</Badge>
        {a.status === "pending_deposit" && <Badge variant="amber">Deposit held until {myt(a.deposit_expires_at)}</Badge>}
        {a.reminders && a.reminders.map((r: string) => <Badge key={r} variant="secondary">WA reminder {r.split(" ")[0]}</Badge>)}
        <span className="ml-auto flex gap-1">
          {a.status === "pending_deposit" && <AsyncButton onClick={() => act("record_deposit", { p_appointment_id: a.appointment_id, p_amount_myr: 100, p_payment_method: "duitnow_qr" })}>Verify Deposit</AsyncButton>}
          {a.status === "confirmed" && <AsyncButton variant="success" onClick={() => act("check_in", { p_appointment_id: a.appointment_id, p_idempotency_key: `chk_apt_${a.appointment_id}` })}>Check-In</AsyncButton>}
          {a.status === "confirmed" && <Button size="sm" variant="outline" onClick={() => openReschedule(a)}><CalendarClock />Reschedule</Button>}
          {["pending_deposit", "confirmed"].includes(a.status) && <><AsyncButton variant="secondary" onClick={() => act("update_appointment_status", { p_appointment_id: a.appointment_id, p_action: "cancel", p_reason: "Client request" })}>Cancel</AsyncButton>
            <AsyncButton variant="secondary" onClick={() => act("update_appointment_status", { p_appointment_id: a.appointment_id, p_action: "no_show" })}>No-Show</AsyncButton></>}</span></div></Card>)}</div></div>);
}
