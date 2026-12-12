"use client";
import { useRouter } from "next/navigation"; import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button"; import { Card } from "@/components/ui/card"; import { Skeleton } from "@/components/ui/skeleton";
import { ErrBox, cardCls, myr, src, useApi } from "@/components/shell"; import { kpis } from "@/lib/adapter";

export default function Dashboard() {
  const { role, err, setErr } = useApi(); const router = useRouter();
  const [p, setP] = useState<"7d" | "30d" | "all">("30d"); const [k, setK] = useState<any>(null);
  useEffect(() => { if (role === "staff") { router.replace("/leads"); return; } setK(null); kpis(role, p).then(setK).catch(setErr); }, [role, p]);
  if (role === "staff") return <p className="text-sm">Owner/Manager only — redirecting…</p>;
  const n = (x: number) => (Number.isFinite(x) ? x : 0);
  const K = k && [["Response Time", `System ${n(k.v_kpi_response_time.median_system_first_response_sec)}s · Human ${n(k.v_kpi_response_time.median_human_first_response_sec)}s`, `${n(k.v_kpi_response_time.sla_under_60s_pct)}% under 60s`],
    ["Lead Conversion", `${n(k.v_kpi_conversion.conversion_rate_pct)}%`, `${k.v_kpi_conversion.won_leads}/${k.v_kpi_conversion.total_leads} leads won`],
    ["No-Show Rate", `${n(k.v_kpi_noshow.noshow_rate_pct)}%`, `${k.v_kpi_noshow.no_show_count}/${k.v_kpi_noshow.confirmed_appointments} confirmed`],
    ["Tier-1 Rebooking", `${n(k.v_kpi_rebooking.rebooking_rate_pct)}%`, `${k.v_kpi_rebooking.tier1_attributed_rebookings}/${k.v_kpi_rebooking.completed_visits_eligible} visits`],
    ["Expiring Liability", myr(n(k.v_kpi_packages_expiring.at_risk_liability_myr)), `${k.v_kpi_packages_expiring.expiring_accounts_count} expiring · ${k.v_kpi_packages_expiring.low_balance_accounts_count} low balance`]];
  const r = k?.v_kpi_revenue_integrity;
  return (<div className="space-y-3"><div className="flex items-center gap-2"><h1 className="font-semibold">Owner Revenue Overview</h1>
    {(["7d", "30d", "all"] as const).map((x) => <Button key={x} size="sm" variant={p === x ? "default" : "outline"} onClick={() => setP(x)} className="h-7 rounded-full px-3">{x}</Button>)}</div><ErrBox e={err} />
    {!k ? <div className="grid gap-3 md:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-24 rounded-xl bg-slate-200/70" />)}</div> : <>
      {k.v_kpi_conversion.total_leads === 0 && <p className="rounded-md bg-amber-50 p-2 text-xs">No data for this period yet — try 30d.</p>}
      <div className="grid gap-3 md:grid-cols-3">{K.map(([t, v, s]: string[]) => <Card key={t} className={cardCls}><p className="text-xs uppercase text-slate-500">{t}</p><p className="text-xl font-semibold">{v}</p><p className="text-xs text-slate-500">{s}</p></Card>)}
        <Card className={cardCls}><p className="text-xs uppercase text-slate-500">Revenue Integrity (kept separate)</p>
          <p className="text-sm">Cash Collected <b>{myr(n(r.total_cash_collected_myr))}</b></p><p className="text-sm">Deposit Applied <b>{myr(n(r.total_deposit_applied_myr))}</b></p><p className="text-sm">Redeemed Value <b>{myr(n(r.total_redeemed_value_myr))}</b></p></Card></div>
      <Card className={cardCls}><p className="mb-1 text-xs uppercase text-slate-500">Lead sources</p>{k.v_kpi_conversion.breakdown_by_source.length === 0 ? <p className="text-xs">–</p> :
        <table className="w-full text-sm"><thead><tr className="text-left text-xs text-slate-500"><th>Source</th><th>Leads</th><th>Won</th></tr></thead><tbody>{k.v_kpi_conversion.breakdown_by_source.map((s: any) => <tr key={s.source}><td>{src(s.source)}</td><td>{s.leads}</td><td>{s.won}</td></tr>)}</tbody></table>}</Card></>}</div>);
}
