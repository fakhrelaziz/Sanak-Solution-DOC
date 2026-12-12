import f00a from "@/mocks/FIX-00A.json"; import f00b from "@/mocks/FIX-00B.json";
import f01a from "@/mocks/FIX-01A.json"; import f01b from "@/mocks/FIX-01B.json";
import f02a from "@/mocks/FIX-02A.json"; import f02b from "@/mocks/FIX-02B.json"; import f02c from "@/mocks/FIX-02C.json";
import f03a from "@/mocks/FIX-03A.json"; import f03b from "@/mocks/FIX-03B.json"; import f03c from "@/mocks/FIX-03C.json";
import f04a from "@/mocks/FIX-04A.json"; import f04b from "@/mocks/FIX-04B.json"; import f05 from "@/mocks/FIX-05.json";

export type Role = "staff" | "manager" | "owner";
export const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";
export class ApiError extends Error {
  constructor(public code: string, public msg: string, public details = "", public hint: string | null = null) { super(msg); }
}
const E = (e: any) => new ApiError(e.code, e.message, e.details, e.hint);
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
export const qualification = f00b.deterministic_qualification_steps;

// ---------- mock store (in-memory; resetMock() restores fixtures) ----------
const SARAH_VISIT = (f03a as any[]).find((v) => v.contact_name === "Sarah Lim");
const init = () => ({ leads: [] as any[], reviews: [] as any[], visits: clone(f03a).filter((v: any) => v.contact_name !== "Sarah Lim") as any[], appts: [] as any[], alerts: [] as any[],
  tasks: clone(f04a.v_lifecycle_rebooking_due) as any[], expiring: clone(f04a.v_lifecycle_expiring_packages) as any[],
  optin: { "55555555-5555-4555-8555-555555555501": true, "55555555-5555-4555-8555-555555555504": true, "55555555-5555-4555-8555-555555555503": true } as Record<string, boolean>,
  consent: [] as any[] });
let db = init();
export const resetMock = () => { db = init(); };
export const mockDb = () => db;
const wait = () => new Promise((r) => setTimeout(r, 200));

async function mock(role: Role, name: string, a: any): Promise<any> {
  await wait();
  const mgr = role !== "staff";
  switch (name) {
    case "simulate_inbound": {
      const key = a.who === "sarah" ? "sarah_inbound_meta_webhook" : "aina_safety_meta_webhook";
      const m = (f00a as any)[key].entry[0].changes[0].value.messages[0];
      if (db.leads.some((l) => l.provider_message_id === m.id)) return { deduplicated: true };
      const src = (f01a as any[])[a.who === "sarah" ? 0 : 1];
      const l = clone(src); l.provider_message_id = m.id;
      if (a.who === "sarah") { l.status = "new"; l.qualification_tier = null; l.contact.lifecycle_stage = "new_lead"; }
      db.leads.push(l); return { deduplicated: false, lead_id: l.id };
    }
    case "capture_lead": { const l = db.leads.find((x) => x.contact.full_name === a.p_full_name);
      if (l && a.p_qualification_step === 3) { l.status = "qualified"; l.qualification_tier = "hot"; } return f01b.rpc_capture_lead.response; }
    case "update_lead_status": {
      const l = db.leads.find((x) => x.id === a.p_lead_id);
      if (a.p_clear_safety_flag) { if (!mgr) throw E(f01b.rpc_update_lead_status_clear_safety.error_staff_blocked);
        l.contact.needs_human_clearance = false; l.bot_paused = false; }
      l.status = a.p_new_status; l.loss_reason = a.p_loss_reason ?? null; return { lead_id: l.id, status: l.status }; }
    case "human_reply_lead": { const l = db.leads.find((x) => x.id === a.p_lead_id);
      l.bot_paused = a.p_pause_bot; l.human_first_response_sec ??= 210; return f01b.rpc_human_reply_lead.response; }
    case "get_availability": return f02a.response;
    case "create_appointment": {
      const l = db.leads.find((x) => x.contact_id === a.p_contact_id);
      if (l?.contact.needs_human_clearance) throw E(f02b.rpc_create_appointment.error_safety_clearance);
      if (db.appts.some((x) => x.prep_start_at === a.p_prep_start_at && x.status !== "cancelled")) throw E(f02b.rpc_create_appointment.error_slot_conflict);
      const r = clone(f02b.rpc_create_appointment.response_pending_deposit) as any;
      r.appointment_id = `77777777-7777-4777-8777-7777777777${String(1 + db.appts.length).padStart(2, "0")}`;
      r.contact_id = a.p_contact_id; r.contact_name = l?.contact.full_name; r.prep_start_at = a.p_prep_start_at;
      if (!a.p_require_deposit) { r.status = "confirmed"; r.deposit_status = "none"; }
      db.appts.push(r); return r; }
    case "record_deposit": { const x = db.appts.find((y) => y.appointment_id === a.p_appointment_id);
      Object.assign(x, { status: "confirmed", deposit_status: "paid", reminders: f02b.rpc_record_deposit.response.reminders_scheduled }); return x; }
    case "update_appointment_status": { const x = db.appts.find((y) => y.appointment_id === a.p_appointment_id);
      if (a.p_action === "reschedule") { // FR-02-09 (SIMPLIFIED): tukar 4 baris lock atomik; bentrok → PT409 dan booking lama TIDAK berubah
        const slot = (f02a as any).response.slots.find((s: any) => s.prep_start_at === a.p_new_prep_start_at);
        const taken = !slot || db.appts.some((y) => y.appointment_id !== x.appointment_id && y.prep_start_at === a.p_new_prep_start_at && y.status !== "cancelled");
        if (taken) { const err = clone(f02c.rpc_update_appointment_status.error_slot_conflict) as any;
          if (slot) err.details = err.details.replace(/overlaps \[.*\)$/, `overlaps [${slot.core_start_at.slice(11, 16)},${slot.core_end_at.slice(11, 16)})`); throw E(err); }
        const r = clone(f02c.rpc_update_appointment_status.response_reschedule) as any;
        Object.assign(r, { appointment_id: x.appointment_id, status: x.status, previous_prep_start_at: x.prep_start_at, prep_start_at: slot.prep_start_at });
        r.resource_locks = slot.allocated_resources.map((rs: any) => ({ resource_id: rs.resource_id,
          during: rs.phase === "prep_numbing" ? `[${slot.prep_start_at},${slot.prep_end_at})` : `[${slot.core_start_at},${slot.core_end_at})` }));
        x.prep_start_at = slot.prep_start_at; return r; }
      x.status = a.p_action === "cancel" ? "cancelled" : a.p_action === "no_show" ? "no_show" : x.status; return f02c.rpc_update_appointment_status.response_cancel; }
    case "check_in": { const x = db.appts.find((y) => y.appointment_id === a.p_appointment_id); x.status = "checked_in";
      if (!db.visits.some((v) => v.appointment_id === x.appointment_id)) { // idempotent: one visit per appointment
        const v = clone(SARAH_VISIT) as any; const sarah = x.contact_id === SARAH_VISIT.contact_id;
        v.id = sarah ? SARAH_VISIT.id : `88888888-8888-4888-8888-8888888888${String(20 + db.visits.length)}`;
        Object.assign(v, { appointment_id: x.appointment_id, contact_id: x.contact_id, contact_name: x.contact_name, visit_status: "waiting",
          deposit_paid_myr: x.deposit_status === "paid" ? 100 : 0, checked_in_at: new Date().toISOString() });
        db.visits.push(v); }
      return f02c.rpc_check_in.response; }
    case "update_visit_status": { const v = db.visits.find((x) => x.id === a.p_visit_id); v.visit_status = a.p_new_status; return f03b.rpc_update_visit_status.response; }
    case "complete_checkout": {
      const v = db.visits.find((x) => x.id === a.p_visit_id);
      if (a.p_settlement_mode === "package_redemption_split") {
        if (v.active_package_account.remaining_units < a.p_units_to_redeem) throw E(f03c.rpc_redeem_package_standalone_s01.error_insufficient_balance);
        v.active_package_account.remaining_units -= a.p_units_to_redeem;
        const r = clone(f03c.rpc_complete_checkout_chloe_split_redemption.response) as any;
        r.financial_summary.cash_collected_myr = (a.p_retail_items_json ?? []).reduce((t: number, i: any) => t + i.qty * i.unit_price_myr, 0); // retail only; redeemed value is never cash
        v.result = r;
      } else {
        const r = clone(f03b.rpc_complete_checkout_sarah_deposit_offset.response) as any; const dep = v.deposit_paid_myr ?? 0;
        r.financial_summary.deposit_applied_myr = dep; r.financial_summary.cash_collected_myr = r.financial_summary.gross_bill_myr - dep; v.result = r;
      }
      v.visit_status = "completed"; v.aftercare_sent = true; return v.result; }
    case "adjust_package": {
      if (!mgr) throw E(f03c.rpc_adjust_package.error_staff_blocked);
      if (!a.p_reason) throw new ApiError("PT422", "REASON_REQUIRED", "p_reason is mandatory");
      const v = db.visits.find((x) => x.active_package_account?.id === a.p_package_account_id);
      if (v) v.active_package_account.remaining_units += a.p_units_delta; return f03c.rpc_adjust_package.response_manager_ok; }
    case "record_review": {
      const who: string = ({ "88888888-8888-4888-8888-888888888801": "Sarah Lim", "88888888-8888-4888-8888-888888888802": "Chloe Tan", "88888888-8888-4888-8888-888888888809": "Mei Ling Tan" } as any)[a.p_visit_id] ?? "Patient";
      const good = a.p_rating >= 4; const r = clone((good ? f04b.rpc_record_review_5_star_chloe : f04b.rpc_record_review_2_star_meiling).response) as any;
      r.wa_reply_simulated = r.wa_reply_simulated.replace(/Chloe|Mei Ling/g, who.split(" ")[0]);
      db.reviews.push({ contact_name: who, rating: a.p_rating, routing_action: r.routing_action });
      if (!good) { if (db.alerts.some((x) => x.task_id === r.manager_task_id)) r.manager_task_id = `f3333333-3333-4333-8333-3333333334${String(db.alerts.length).padStart(2, "0")}`;
        db.alerts.push({ task_id: r.manager_task_id, full_name: who, rating: a.p_rating, comment: a.p_comment, status: "open" }); }
      return r; }
    case "set_marketing_opt_in": { db.optin[a.p_contact_id] = a.p_granted;
      db.consent.push({ contact_id: a.p_contact_id, granted: a.p_granted, source: a.p_source, at: new Date().toISOString() }); return f04b.rpc_set_marketing_opt_in.response; }
    case "manage_lifecycle_task": {
      if (a.p_action === "resolve_service_recovery") { if (!mgr) throw E({ code: "PT403", message: "ROLE_NOT_ALLOWED", details: "role=staff cannot resolve_service_recovery", hint: "Switch to Clinic Manager or Owner account" });
        const x = db.alerts.find((y) => y.task_id === a.p_task_id); if (x) { x.status = "resolved"; x.note = a.p_note; } }
      else { const t = db.tasks.find((y) => y.task_id === a.p_task_id); if (t) t.status = "snoozed"; }
      return f04b.rpc_manage_lifecycle_task.response; }
  }
  throw new Error(`mock: unknown rpc ${name}`);
}
async function mockView(name: string): Promise<any> {
  await wait();
  // PENTING: selalu kembalikan SALINAN. Kalau yang dikembalikan array db yang sama, React menganggap
  // state tidak berubah (referensi sama) dan tidak re-render, sehingga lead baru "hilang" sampai ada re-render lain.
  const t: Record<string, any[]> = { leads: db.leads, service_visits: db.visits, appointments: db.appts, v_lifecycle_expiring_packages: db.expiring,
    v_lifecycle_rebooking_due: db.tasks, alerts: db.alerts, reviews: db.reviews, consent: db.consent };
  if (name in t) return clone(t[name]);
  throw new Error(`mock: unknown view ${name}`);
}

// ---------- live (Supabase PostgREST + n8n) ----------
const jwt = (r: Role) => (({ staff: process.env.NEXT_PUBLIC_DEMO_JWT_STAFF, manager: process.env.NEXT_PUBLIC_DEMO_JWT_MANAGER, owner: process.env.NEXT_PUBLIC_DEMO_JWT_OWNER }) as any)[r];
async function live(role: Role, path: string, init?: RequestInit) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, { ...init,
    headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, Authorization: `Bearer ${jwt(role)}`, "Content-Type": "application/json" } });
  const j = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(j?.code ?? String(res.status), j?.message ?? res.statusText, j?.details ?? "", j?.hint ?? null);
  return j;
}

// ---------- public API (the only thing UI code imports) ----------
export async function rpc(role: Role, name: string, args: any = {}) {
  if (USE_MOCK) return mock(role, name, args);
  if (name === "simulate_inbound") { // WF-01 calls rpc/capture_lead with the backend key
    const body = (f00a as any)[args.who === "sarah" ? "sarah_inbound_meta_webhook" : "aina_safety_meta_webhook"];
    const r = await fetch(process.env.NEXT_PUBLIC_N8N_WA_SIMULATOR_URL!, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) throw new ApiError(String(r.status), "N8N_WEBHOOK_FAILED"); return { deduplicated: false };
  }
  return live(role, `rpc/${name}`, { method: "POST", body: JSON.stringify(args) });
}
export async function view(role: Role, name: string, query = "") {
  if (USE_MOCK) return mockView(name);
  const t: Record<string, string> = { leads: "leads?select=*,contact:contacts(*)" };
  return live(role, (t[name] ?? name) + (query ? (name in t ? "&" : "?") + query : ""));
}
export async function kpis(role: Role, period: "7d" | "30d" | "all") {
  if (USE_MOCK) { await wait();
    if (period === "30d") return clone(f05) as any;
    return { v_kpi_response_time: { median_system_first_response_sec: 0, median_human_first_response_sec: 0, total_leads_measured: 0, sla_under_60s_pct: 0 },
      v_kpi_conversion: { total_leads: 0, won_leads: 0, conversion_rate_pct: 0, breakdown_by_source: [] }, v_kpi_noshow: { confirmed_appointments: 0, no_show_count: 0, noshow_rate_pct: 0 },
      v_kpi_revenue_integrity: { total_cash_collected_myr: 0, total_deposit_applied_myr: 0, total_redeemed_value_myr: 0, completed_visits_count: 0 },
      v_kpi_rebooking: { completed_visits_eligible: 0, tier1_attributed_rebookings: 0, rebooking_rate_pct: 0 },
      v_kpi_packages_expiring: (f05 as any).v_kpi_packages_expiring } as any; }
  const names = ["v_kpi_response_time", "v_kpi_conversion", "v_kpi_noshow", "v_kpi_revenue_integrity", "v_kpi_rebooking"];
  const out: any = {};
  await Promise.all([...names.map(async (n) => (out[n] = (await live(role, `${n}?period_key=eq.${period}`))[0])),
    live(role, "v_kpi_packages_expiring?period_key=eq.current").then((r) => (out.v_kpi_packages_expiring = r[0]))]);
  return out;
}
