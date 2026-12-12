"use client";
import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge"; import { Button } from "@/components/ui/button"; import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox"; import { Label } from "@/components/ui/label"; import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AsyncButton } from "@/components/async-button";
import { Empty, ErrBox, cardCls, hum, myr, useApi } from "@/components/shell";

const PEOPLE = [["55555555-5555-4555-8555-555555555501", "Sarah Lim", "88888888-8888-4888-8888-888888888801"], ["55555555-5555-4555-8555-555555555504", "Chloe Tan", "88888888-8888-4888-8888-888888888802"], ["55555555-5555-4555-8555-555555555503", "Mei Ling Tan", "88888888-8888-4888-8888-888888888809"]];
export default function Lifecycle() {
  const { role, err, rpc, view } = useApi();
  const [tab, setTab] = useState("360"); const [d, setD] = useState<any>({ exp: [], tasks: [], alerts: [], visits: [], consent: [], reviews: [] }); const [info, setInfo] = useState("");
  const load = useCallback(async () => setD({ exp: (await view("v_lifecycle_expiring_packages")) ?? [], tasks: (await view("v_lifecycle_rebooking_due")) ?? [],
    alerts: (await view("alerts")) ?? [], visits: (await view("service_visits")) ?? [], consent: (await view("consent")) ?? [], reviews: (await view("reviews")) ?? [] }), []);
  useEffect(() => { load(); }, [load]);
  const act = async (n: string, a: any) => { const r = await rpc(n, a); if (r) { setInfo(r.wa_reply_simulated ?? ""); await load(); } };
  const optIn = (id: string) => d.consent.filter((c: any) => c.contact_id === id).slice(-1)[0]?.granted ?? true;
  return (<div className="space-y-3"><Tabs value={tab} onValueChange={setTab}><TabsList>{[["360", "Customer 360"], ["queue", "Action Queue"]].map(([k, l]) => <TabsTrigger key={k} value={k}>{l}</TabsTrigger>)}</TabsList></Tabs>
    <ErrBox e={err} />{info && <p className="rounded-md bg-emerald-50 p-2 text-xs">WhatsApp reply (simulated): {info}</p>}
    {tab === "360" ? <div className="grid gap-3 md:grid-cols-3">{PEOPLE.map(([id, name, vid]) => { const mine = d.visits.filter((x: any) => x.contact_id === id); const pkg = mine.find((x: any) => x.active_package_account)?.active_package_account ?? d.exp.find((x: any) => x.contact_id === id); const on = optIn(id);
      const review = d.reviews.filter((r: any) => r.contact_name === name).slice(-1)[0];
      return <Card key={id} className={cardCls}><b>{name}</b> <Badge variant={on ? "green" : "secondary"}>{on ? "Opted-in" : "Opted-out"}</Badge>
        <p className="my-1 text-xs">{pkg ? `Package ${pkg.remaining_units}/${pkg.total_units} sessions · expires ${pkg.expiry_date}` : "No active package"}</p>
        <div className="mb-1 flex flex-wrap gap-1">{mine.some((x: any) => x.aftercare_sent) && <Badge variant="green">Aftercare sent</Badge>}
          {review && <Badge variant={review.rating >= 4 ? "green" : "red"}>{review.rating}★ · {review.routing_action === "google_link_sent" ? "Google Review link sent" : "Private manager alert"}</Badge>}</div>
        <p className="text-[10px] font-semibold uppercase text-muted-foreground">Visit history</p>
        <ul className="mb-1 text-xs text-slate-600">{mine.length === 0 ? <li className="text-slate-400">No visits yet</li> : mine.map((x: any) => <li key={x.id}>{x.service_name} · {hum(x.visit_status)}{x.result?.receipt_number ? ` · ${x.result.receipt_number}` : ""}</li>)}</ul>
        <div className="flex items-center gap-2"><Checkbox id={`optin-${id}`} checked={on} onCheckedChange={(v) => act("set_marketing_opt_in", { p_contact_id: id, p_granted: v === true, p_source: "ui_toggle" })} /><Label htmlFor={`optin-${id}`} className="cursor-pointer text-xs font-normal">PDPA marketing opt-in</Label></div>
        <div className="mt-2 flex gap-1"><AsyncButton onClick={() => act("record_review", { p_visit_id: vid, p_rating: 5, p_comment: "Great session" })}>Simulate 5★</AsyncButton>
          <AsyncButton variant="destructive" onClick={() => act("record_review", { p_visit_id: vid, p_rating: 2, p_comment: "Waited 25 minutes before numbing." })}>Simulate 2★</AsyncButton></div>
        <ul className="mt-2 text-[10px] text-muted-foreground">{d.consent.filter((c: any) => c.contact_id === id).map((c: any, i: number) => <li key={i}>Consent log: {c.granted ? "granted" : "revoked"} via {hum(c.source)}</li>)}</ul></Card>; })}</div>
    : <div className="space-y-4">
      <section><h2 className="mb-1 text-sm font-semibold">Expiring / low-balance packages</h2>{d.exp.length === 0 ? <Empty>None</Empty> : d.exp.map((e: any) => <Card key={e.package_account_id} className={cardCls}><b>{e.full_name}</b> · {e.remaining_units}/{e.total_units} · {myr(e.at_risk_value_myr)} at risk · <Badge variant="amber">{e.days_to_expiry} days left</Badge> <Badge variant="secondary">{hum(e.alert_stage).replace("-", "‑")}</Badge></Card>)}</section>
      <section><h2 className="mb-1 text-sm font-semibold">Rebooking due</h2><div className="space-y-1">{d.tasks.map((t: any) => <Card key={t.task_id} className={cardCls}><div className="flex items-center gap-2"><b>{t.full_name}</b><span className="text-xs">{t.rule_name} · due {t.next_due_date}</span><Badge variant="secondary">{hum(t.status)}</Badge>
        <AsyncButton className="ml-auto" onClick={() => act("manage_lifecycle_task", { p_task_id: t.task_id, p_action: "snooze_reminder", p_snooze_until: "2027-01-24" })}>Snooze</AsyncButton></div></Card>)}</div></section>
      <section><h2 className="mb-1 text-sm font-semibold">Private manager alerts (1–3★)</h2>{role === "staff" ? <Empty>🔒 Private service-recovery alerts are visible to Manager and Owner only.</Empty> : d.alerts.length === 0 ? <Empty>No alerts. Simulate a 2★ review in Customer 360.</Empty> : d.alerts.map((a: any) => <Card key={a.task_id} className={cardCls}><div className="flex items-center gap-2"><b>{a.full_name}</b> {a.rating}★ <span className="text-xs">{a.comment}</span><Badge variant={a.status === "open" ? "red" : "green"}>{hum(a.status)}</Badge>
        {a.status === "open" && <AsyncButton className="ml-auto" onClick={() => act("manage_lifecycle_task", { p_task_id: a.task_id, p_action: "resolve_service_recovery", p_note: "Called client and apologized." })}>Resolve Alert</AsyncButton>}</div></Card>)}</section></div>}</div>);
}
