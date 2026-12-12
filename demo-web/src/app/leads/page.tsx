"use client";
import Link from "next/link"; import { useCallback, useEffect, useState } from "react";
import { Badge, Btn, Card, Empty, ErrBox, hum, src, useApi } from "@/components/shell";
import { qualification, USE_MOCK } from "@/lib/adapter";

const FILTERS: [string, string][] = [["all", "All"], ["new", "New"], ["qualified", "Qualified"], ["needs_human_clearance", "Needs clearance"], ["won", "Won"], ["lost", "Lost"]];
const LOSS = ["Price too high", "No response", "Chose another clinic", "Not suitable / medical reason", "Other"];
export default function Leads() {
  const { err, rpc, view } = useApi();
  const [leads, setLeads] = useState<any[] | null>(null); const [f, setF] = useState("all"); const [sel, setSel] = useState<string | null>(null);
  const [text, setText] = useState(""); const [lossOpen, setLossOpen] = useState(false); const [reason, setReason] = useState(""); const [step, setStep] = useState(0);
  const load = useCallback(async () => setLeads((await view("leads")) ?? []), []);
  useEffect(() => { load(); }, [load]);
  const lead = leads?.find((l) => l.id === sel); const shown = leads?.filter((l) => f === "all" || l.status === f) ?? [];
  const act = async (name: string, args: any) => { if (await rpc(name, args)) await load(); };
  const sim = async (who: string) => { setStep(0); await act("simulate_inbound", { who }); };
  const pick = async () => { if (step === 2) await act("capture_lead", { p_full_name: "Sarah Lim", p_qualification_step: 3 }); setStep(step + 1); };
  const q = qualification[Math.min(step, 2)] as any;
  return (<div className="grid gap-4 md:grid-cols-[1fr_340px]"><section>
    <div className="mb-2 flex flex-wrap gap-1">{FILTERS.map(([k, l]) => <button key={k} onClick={() => setF(k)} className={`rounded-full border px-2 py-0.5 text-xs ${f === k ? "bg-slate-800 text-white" : "bg-white"}`}>{l}</button>)}</div>
    <ErrBox e={err} />
    {leads === null ? <p className="text-sm text-slate-500">Loading…</p> : shown.length === 0 ? <Empty>No leads yet. Use the WhatsApp simulator →</Empty> :
      <div className="space-y-2">{shown.map((l) => <Card key={l.id} className={`cursor-pointer ${sel === l.id ? "ring-2 ring-slate-800" : ""}`}>
        <div onClick={() => setSel(l.id)}>
          {l.status === "needs_human_clearance" && <div className="mb-2 rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white">NEEDS HUMAN CLEARANCE — automation paused, booking blocked</div>}
          <div className="flex items-center gap-2"><b>{l.contact.full_name}</b><Badge tone={l.status === "won" ? "green" : l.status === "lost" ? "slate" : l.status === "needs_human_clearance" ? "red" : "blue"}>{hum(l.status)}</Badge>
            {l.status === "won" && <Badge tone="green">Converted</Badge>}{l.bot_paused && <Badge tone="amber">Bot paused</Badge>}</div>
          <p className="mt-1 text-xs text-slate-600">{src(l.source)} · {l.service_interest} · {l.assignee_name}</p>
          <div className="mt-1 flex gap-2"><Badge>System reply {l.system_first_response_sec ?? "–"}s</Badge><Badge tone="amber">Human reply {l.human_first_response_sec ?? "–"}s</Badge></div></div></Card>)}</div>}
  </section>
  <aside className="space-y-3">
    <Card><b className="text-sm">WhatsApp Simulator</b>
      <p className="text-xs text-slate-500">Simulated WhatsApp messages. Nothing is actually sent.</p>
      <div className="my-2 flex gap-2"><Btn onClick={() => sim("sarah")}>Inbound: Sarah</Btn><Btn onClick={() => sim("aina")}>Inbound: Aina</Btn></div>
      {USE_MOCK && leads?.some((l) => l.contact.full_name === "Sarah Lim") && (step < 3 ? <div className="rounded bg-slate-50 p-2 text-xs">
        <p className={`mb-1 rounded p-1.5 ${q.price_range_card_approved ? "border-l-4 border-green-600 bg-green-50" : "font-medium"}`}>{q.price_range_card_approved && <b className="block text-[10px] uppercase text-green-700">Doctor-approved price guide</b>}Bot: {q.bot_prompt}</p>
        <div className="flex flex-wrap gap-1">{q.options.map((o: string) => <Btn key={o} className="!bg-white !text-slate-800 border" onClick={pick}>{o}</Btn>)}</div></div>
        : <p className="text-xs text-green-700">Qualified · hot lead (3-step flow complete)</p>)}</Card>
    {lead && <Card><b>{lead.contact.full_name}</b>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Reply as human…" className="my-2 w-full rounded border p-1 text-xs" rows={3} />
      <div className="flex flex-wrap gap-1">
        <Btn disabled={!text} onClick={() => act("human_reply_lead", { p_lead_id: lead.id, p_message_text: text, p_pause_bot: true }).then(() => setText(""))}>Human Takeover</Btn>
        {lead.status === "needs_human_clearance" && <Btn className="!bg-red-700" onClick={() => act("update_lead_status", { p_lead_id: lead.id, p_new_status: "qualified", p_clear_safety_flag: true })}>Clear Safety Flag</Btn>}
        <Btn onClick={() => setLossOpen(true)}>Mark Lost</Btn>
        <Btn className="!bg-green-700" onClick={() => act("update_lead_status", { p_lead_id: lead.id, p_new_status: "won" })}>Convert to Booking</Btn></div>
      {lead.status === "won" && <Link href="/bookings" className="mt-2 block text-xs underline">Go to Bookings →</Link>}</Card>}
  </aside>
  {lossOpen && lead && <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30"><Card className="w-80 space-y-2"><b className="text-sm">Mark {lead.contact.full_name} as lost</b>
    <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full rounded border p-1 text-xs"><option value="">Select a reason…</option>{LOSS.map((r) => <option key={r}>{r}</option>)}</select>
    <div className="flex gap-2"><Btn disabled={!reason} onClick={async () => { await act("update_lead_status", { p_lead_id: lead.id, p_new_status: "lost", p_loss_reason: reason }); setLossOpen(false); setReason(""); }}>Confirm lost</Btn>
      <Btn className="!bg-slate-400" onClick={() => { setLossOpen(false); setReason(""); }}>Cancel</Btn></div></Card></div>}
  </div>);
}
