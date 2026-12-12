"use client";
import Link from "next/link"; import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge"; import { Button } from "@/components/ui/button"; import { Card } from "@/components/ui/card"; import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AsyncButton } from "@/components/async-button";
import { Empty, ErrBox, SkeletonList, cardCls, hum, src, useApi, useToast } from "@/components/shell";
import { cn } from "@/lib/utils";
import { qualification, USE_MOCK } from "@/lib/adapter";

const FILTERS: [string, string][] = [["all", "All"], ["new", "New"], ["qualified", "Qualified"], ["needs_human_clearance", "Needs clearance"], ["won", "Won"], ["lost", "Lost"]];
const LOSS = ["Price too high", "No response", "Chose another clinic", "Not suitable / medical reason", "Other"];
const AV = ["bg-indigo-500", "bg-violet-500", "bg-sky-500", "bg-emerald-500", "bg-rose-500", "bg-amber-500"];
const avatar = (n: string) => AV[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % AV.length];
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const tone = (s: string): "green" | "secondary" | "red" | "blue" => (s === "won" ? "green" : s === "lost" ? "secondary" : s === "needs_human_clearance" ? "red" : "blue");

export default function Leads() {
  const { role, err, rpc, view } = useApi(); const toast = useToast();
  const [leads, setLeads] = useState<any[] | null>(null); const [f, setF] = useState("all"); const [sel, setSel] = useState<string | null>(null);
  const [text, setText] = useState(""); const [lossOpen, setLossOpen] = useState(false); const [reason, setReason] = useState(""); const [step, setStep] = useState(0);
  const [busy, setBusy] = useState<string | null>(null); const [note, setNote] = useState("");
  const [fresh, setFresh] = useState<string[]>([]); const seen = useRef<Set<string> | null>(null);

  // Ambil leads; set array BARU supaya React pasti re-render; tandai lead yang baru datang (efek kedip).
  const load = useCallback(async () => {
    const r = await view("leads");
    if (!Array.isArray(r)) { setLeads((p) => p ?? []); return null; }
    const ids = r.map((l: any) => l.id as string);
    if (seen.current) { const added = ids.filter((i) => !seen.current!.has(i)); if (added.length) { setFresh(added); setTimeout(() => setFresh([]), 3200); } }
    seen.current = new Set(ids); setLeads([...r]); return r.length;
  }, [role]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (fresh[0]) document.getElementById(`lead-${fresh[0]}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [fresh]);

  const lead = leads?.find((l) => l.id === sel); const shown = leads?.filter((l) => f === "all" || l.status === f) ?? [];
  const count = (k: string) => (leads ?? []).filter((l) => k === "all" || l.status === k).length;
  const act = async (name: string, args: any) => { if (await rpc(name, args)) await load(); };

  const sim = async (who: string) => {
    if (busy) return; const nm = who === "sarah" ? "Sarah" : "Aina"; setBusy(who); setNote(""); setStep(0); setF("all");
    try {
      const before = leads?.length ?? 0; const res: any = await rpc("simulate_inbound", { who }); if (!res) return;
      let n = await load();
      // Mode live: n8n memproses async, jadi lead bisa telat masuk DB. Cek ulang beberapa kali sampai muncul.
      if (!USE_MOCK && !res.deduplicated) for (let i = 0; i < 8 && n !== null && n <= before; i++) { await new Promise((r) => setTimeout(r, 600)); n = await load(); }
      if (res.deduplicated) { toast(`${nm}'s message was already received`, "warn"); setNote(`${nm}'s message was already received — duplicate ignored. Press “reset” (top right) to start over.`); }
      else toast(who === "sarah" ? "Sarah's WhatsApp message received — instant auto-reply sent 💬" : "Aina's message flagged — needs human clearance 🚩", who === "sarah" ? "success" : "warn");
    } finally { setBusy(null); }
  };
  const pick = async () => { if (busy) return; setBusy("pick"); try { if (step === 2) await act("capture_lead", { p_full_name: "Sarah Lim", p_qualification_step: 3 }); setStep(step + 1); } finally { setBusy(null); } };
  const q = qualification[Math.min(step, 2)] as any;

  return (<div className="grid gap-5 md:grid-cols-[1fr_340px]"><section>
    <div className="mb-3 flex flex-wrap gap-1.5">{FILTERS.map(([k, l]) => <Button key={k} size="sm" variant={f === k ? "default" : "outline"} onClick={() => setF(k)} className={cn("h-7 rounded-full px-3", f !== k && "text-slate-600 hover:border-indigo-300 hover:bg-indigo-50")}>
      {l}<span className={cn("rounded-full px-1.5 text-[10px]", f === k ? "bg-white/25" : "bg-slate-100 text-slate-500")}>{count(k)}</span></Button>)}</div>
    <ErrBox e={err} />
    {leads === null ? <SkeletonList /> : shown.length === 0 ? <Empty>{leads.length === 0 ? "No leads yet. Tap “Inbound: Sarah” in the WhatsApp simulator →" : "No leads in this filter."}</Empty> :
      <div className="space-y-2.5">{shown.map((l) => <div key={l.id} id={`lead-${l.id}`} className={`rounded-xl ${fresh.includes(l.id) ? "animate-flash" : ""}`}><Card className={cn(cardCls, "cursor-pointer hover:-translate-y-px active:scale-[.995]", sel === l.id && "ring-2 ring-primary")}>
        <div onClick={() => setSel(l.id)} className="flex gap-3">
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-white ${avatar(l.contact.full_name)}`}>{initials(l.contact.full_name)}</span>
          <div className="min-w-0 flex-1">
            {l.status === "needs_human_clearance" && <div className="mb-2 rounded-lg bg-red-600 px-2 py-1 text-xs font-semibold text-white">NEEDS HUMAN CLEARANCE — automation paused, booking blocked</div>}
            <div className="flex flex-wrap items-center gap-1.5"><b>{l.contact.full_name}</b>{fresh.includes(l.id) && <Badge variant="blue">✨ NEW</Badge>}<Badge variant={tone(l.status)}>{hum(l.status)}</Badge>
              {l.status === "won" && <Badge variant="green">Converted</Badge>}{l.bot_paused && <Badge variant="amber">Bot paused</Badge>}</div>
            <p className="mt-1 text-xs text-muted-foreground">{src(l.source)} · {l.service_interest} · {l.assignee_name}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5"><Badge variant="secondary">⚡ System reply {l.system_first_response_sec ?? "–"}s</Badge><Badge variant="amber">🙋 Human reply {l.human_first_response_sec ?? "–"}s</Badge></div></div></div></Card></div>)}</div>}
  </section>
  <aside className="space-y-3 md:sticky md:top-20 md:self-start">
    <Card className="animate-rise overflow-hidden"><div className="bg-emerald-600 px-3 py-2 text-white"><b className="text-sm">💬 WhatsApp Simulator</b><p className="text-[11px] text-emerald-50">Simulated messages. Nothing is actually sent.</p></div>
      <div className="p-3"><div className="flex gap-2"><AsyncButton variant="success" disabled={!!busy} className="flex-1" onClick={() => sim("sarah")}>Inbound: Sarah</AsyncButton><AsyncButton variant="destructive" disabled={!!busy} className="flex-1" onClick={() => sim("aina")}>Inbound: Aina</AsyncButton></div>
      {note && <p className="mt-2 rounded-lg bg-amber-50 p-2 text-xs text-amber-800">{note}</p>}
      {USE_MOCK && leads?.some((l) => l.contact.full_name === "Sarah Lim") && <div className="mt-3 rounded-lg bg-[#efeae2] p-2 text-xs">{step < 3 ? <>
        <p className={`mb-2 max-w-[92%] animate-rise rounded-lg rounded-tl-none bg-white p-2 shadow-sm ${q.price_range_card_approved ? "border-l-4 border-emerald-600" : ""}`} key={step}>{q.price_range_card_approved && <b className="block text-[10px] uppercase text-emerald-700">Doctor-approved price guide</b>}<span className="text-slate-800">{q.bot_prompt}</span></p>
        <div className="flex flex-wrap justify-end gap-1">{q.options.map((o: string) => <AsyncButton key={o} variant="outline" disabled={!!busy} className="rounded-full text-slate-800 hover:bg-emerald-50" onClick={pick}>{o}</AsyncButton>)}</div></>
        : <p className="animate-rise rounded-lg bg-emerald-100 p-2 text-emerald-800">✅ Qualified · hot lead (3-step flow complete)</p>}</div>}</div></Card>
    {lead ? <Card key={lead.id} className={cardCls}><div className="mb-2 flex items-center gap-2"><span className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-semibold text-white ${avatar(lead.contact.full_name)}`}>{initials(lead.contact.full_name)}</span><b>{lead.contact.full_name}</b></div>
      <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Reply as human…" className="mb-2 text-xs" rows={3} />
      <div className="flex flex-wrap gap-1.5">
        <AsyncButton disabled={!text} onClick={() => act("human_reply_lead", { p_lead_id: lead.id, p_message_text: text, p_pause_bot: true }).then(() => setText(""))}>Human Takeover</AsyncButton>
        {lead.status === "needs_human_clearance" && <AsyncButton variant="destructive" onClick={() => act("update_lead_status", { p_lead_id: lead.id, p_new_status: "qualified", p_clear_safety_flag: true })}>Clear Safety Flag</AsyncButton>}
        <AsyncButton variant="secondary" onClick={() => setLossOpen(true)}>Mark Lost</AsyncButton>
        <AsyncButton variant="success" onClick={() => act("update_lead_status", { p_lead_id: lead.id, p_new_status: "won" })}>Convert to Booking</AsyncButton></div>
      {lead.status === "won" && <Link href="/bookings" className="mt-2 block text-xs font-medium text-primary hover:underline">Go to Bookings →</Link>}</Card>
      : leads && leads.length > 0 && <p className="px-1 text-xs text-slate-400">👈 Select a lead to reply, convert or mark lost.</p>}
  </aside>
  <Dialog open={lossOpen && !!lead} onOpenChange={(o) => { if (!o) { setLossOpen(false); setReason(""); } }}><DialogContent className="max-w-sm">
    <DialogHeader><DialogTitle>Mark {lead?.contact.full_name} as lost</DialogTitle><DialogDescription>A loss reason is required.</DialogDescription></DialogHeader>
    <Select value={reason} onValueChange={setReason}><SelectTrigger aria-label="Loss reason" className="text-xs"><SelectValue placeholder="Select a reason…" /></SelectTrigger>
      <SelectContent>{LOSS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent></Select>
    <DialogFooter className="gap-2 sm:gap-0"><Button variant="secondary" size="sm" onClick={() => { setLossOpen(false); setReason(""); }}>Cancel</Button>
      <AsyncButton disabled={!reason} onClick={async () => { await act("update_lead_status", { p_lead_id: lead.id, p_new_status: "lost", p_loss_reason: reason }); setLossOpen(false); setReason(""); }}>Confirm lost</AsyncButton></DialogFooter>
  </DialogContent></Dialog>
  </div>);
}
