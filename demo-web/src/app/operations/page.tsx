"use client";
import { useCallback, useEffect, useState } from "react";
import { Badge, Btn, Card, ErrBox, hum, myr, useApi } from "@/components/shell";

const COLS = [["waiting", "Waiting"], ["prep_numbing", "Prep Numbing"], ["in_progress", "In Progress"], ["ready_for_checkout", "Ready for Checkout"]];
export default function Ops() {
  const { role, err, rpc, view } = useApi();
  const [vs, setVs] = useState<any[]>([]); const [co, setCo] = useState<any>(null); const [retail, setRetail] = useState(true); const [res, setRes] = useState<any>(null);
  const [adj, setAdj] = useState<any>(null); const [reason, setReason] = useState(""); const [delta, setDelta] = useState(1);
  const load = useCallback(async () => setVs((await view("service_visits")) ?? []), []);
  useEffect(() => { load(); }, [load]);
  const next = (s: string) => COLS[COLS.findIndex((c) => c[0] === s) + 1][0];
  const checkout = async () => { const pkg = co.active_package_account; const id = co.id;
    const r = await rpc("complete_checkout", { p_visit_id: id, p_idempotency_key: `chkout_vis_${id}`, p_settlement_mode: pkg ? "package_redemption_split" : "ala_carte_with_deposit",
      p_package_account_id: pkg?.id ?? null, p_units_to_redeem: pkg ? 1 : 0, p_cash_payment_method: "duitnow_qr",
      p_retail_items_json: pkg && retail ? [{ service_id: "33333333-3333-4333-8333-333333333302", item_name: "Post-Laser Recovery Cream", qty: 1, unit_price_myr: 180 }] : [] });
    if (r) { setRes(r); setCo(null); await load(); } };
  const openAdjust = async (v: any) => { // staff: the backend itself refuses (403); manager/owner get the reason form
    if (role === "staff") { await rpc("adjust_package", { p_package_account_id: v.active_package_account.id, p_units_delta: 1, p_reason: "staff attempt" }); return; }
    setAdj(v); setReason(""); setDelta(1); };
  const confirmAdjust = async () => { if (await rpc("adjust_package", { p_package_account_id: adj.active_package_account.id, p_units_delta: delta, p_reason: reason })) { setAdj(null); await load(); } };
  const dep = co?.deposit_paid_myr ?? 0;
  return (<div className="space-y-3"><h1 className="font-semibold">Service Queue</h1><ErrBox e={err} />
    {vs.every((v) => v.visit_status === "completed") && <p className="rounded border border-dashed p-3 text-xs text-slate-500">Queue is empty. Patients appear here after a 1-tap check-in from Bookings.</p>}
    <div className="grid gap-3 md:grid-cols-4">{COLS.map(([k, label]) => { const items = vs.filter((v) => v.visit_status === k); return <div key={k} className="rounded-lg bg-slate-100 p-2">
      <p className="mb-2 text-xs font-semibold uppercase text-slate-600">{label} ({items.length})</p>
      {items.length === 0 && <p className="text-xs text-slate-400">Empty</p>}
      <div className="space-y-2">{items.map((v) => <Card key={v.id}><b className="text-sm">{v.contact_name}</b>
        <div className="my-1 flex flex-wrap gap-1">{v.intake_completed && <Badge tone="green">Intake & PDPA Done</Badge>}{v.deposit_paid_myr > 0 && <Badge tone="blue">Deposit {myr(v.deposit_paid_myr)}</Badge>}
          {v.active_package_account && <Badge tone="amber">Package {v.active_package_account.remaining_units}/{v.active_package_account.total_units}</Badge>}</div>
        <div className="flex flex-wrap gap-1">{k !== "ready_for_checkout" ? <Btn onClick={async () => { if (await rpc("update_visit_status", { p_visit_id: v.id, p_new_status: next(k) })) await load(); }}>→ {hum(next(k))}</Btn>
          : <Btn className="!bg-green-700" onClick={() => { setCo(v); setRes(null); }}>Checkout</Btn>}
          {v.active_package_account && <Btn className="!bg-slate-500" title={role === "staff" ? "Manager / Owner only" : ""} onClick={() => openAdjust(v)}>{role === "staff" ? "🔒 " : ""}Adjust Package</Btn>}</div></Card>)}</div></div>; })}</div>
    {adj && <Card className="space-y-2"><b className="text-sm">Adjust package — {adj.contact_name}</b>
      <p className="text-xs text-slate-500">Corrections are added to an append-only ledger. A reason is required.</p>
      <div className="flex flex-wrap items-center gap-2"><select value={delta} onChange={(e) => setDelta(+e.target.value)} className="rounded border p-1 text-xs"><option value={1}>+1 session</option><option value={-1}>−1 session</option></select>
        <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason" className="min-w-[14rem] rounded border p-1 text-xs" />
        <Btn onClick={confirmAdjust}>Post adjustment</Btn><Btn className="!bg-slate-400" onClick={() => setAdj(null)}>Cancel</Btn></div></Card>}
    {co && <Card className="border-green-600"><b>Checkout — {co.contact_name}</b>
      <p className="my-1 text-xs">{co.active_package_account ? `Package session: −1 session (${myr(600)} redeemed from the package, no cash for the treatment)` : `Single session ${myr(600)} − deposit ${myr(dep)} = ${myr(600 - dep)} cash to collect`}</p>
      {co.active_package_account && <label className="text-xs"><input type="checkbox" checked={retail} onChange={(e) => setRetail(e.target.checked)} /> Add Post-Laser Recovery Cream {myr(180)} (cash, DuitNow QR)</label>}
      <div className="mt-2 flex gap-2"><Btn onClick={checkout}>Complete Checkout</Btn><Btn className="!bg-slate-400" onClick={() => setCo(null)}>Cancel</Btn></div></Card>}
    {res && <Card className="border-green-600"><b>Receipt {res.receipt_number}</b>
      <div className="my-2 grid grid-cols-3 gap-2 text-center text-sm">{([["Cash Collected", res.financial_summary.cash_collected_myr], ["Deposit Applied", res.financial_summary.deposit_applied_myr], ["Redeemed Value", res.financial_summary.redeemed_value_myr]] as const).map(([l, n]) => <div key={l} className="rounded bg-slate-50 p-2"><p className="text-[10px] uppercase text-slate-500">{l}</p><b>{myr(n)}</b></div>)}</div>
      <p className="text-[10px] text-slate-500">{res.receipt_disclaimer}</p>
      {res.wa_balance_receipt_simulated && <p className="mt-2 rounded bg-green-50 p-2 text-xs">WhatsApp balance receipt (simulated): {res.wa_balance_receipt_simulated.body}</p>}</Card>}</div>);
}
