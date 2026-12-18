import { jsonValue, query } from "@/lib/db";
import { findMockTracking } from "@/lib/mock-tracking";

const STEP_RULES = [
  { id: "placed", afterHours: 0 },
  { id: "confirmed", afterHours: 0, needsConfirm: true },
  { id: "packed", afterHours: 12, needsConfirm: true },
  { id: "shipped", afterHours: 36, needsConfirm: true },
  { id: "out", afterHours: 96, needsConfirm: true },
  { id: "delivered", afterHours: 144, needsConfirm: true },
];

function trackingFor(row) {
  const created = new Date(row.created_at).getTime();
  const ageHours = Number.isFinite(created) ? (Date.now() - created) / 36e5 : 0;
  const confirmed = row.payment === "cod" || row.payment_status === "paid" || row.payment_status === "cod";
  const steps = STEP_RULES.map((step) => ({
    id: step.id,
    done: ageHours >= step.afterHours && (!step.needsConfirm || confirmed),
  }));
  const current = [...steps].reverse().find((step) => step.done)?.id || "placed";
  const items = jsonValue(row.items) || [];
  return {
    id: row.id,
    placedAt: new Date(row.created_at).toISOString(),
    payment: row.payment,
    paymentStatus: row.payment_status || "pending",
    itemCount: items.reduce((sum, item) => sum + Number(item.qty || 0), 0),
    current,
    steps,
  };
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const trackingId = String(id || "").trim();
  if (!/^[A-Za-z0-9-]{6,80}$/.test(trackingId)) {
    return Response.json({ ok: false, error: "NOT_FOUND" }, { status: 404 });
  }

  const mock = findMockTracking(trackingId);
  if (mock) return Response.json({ ok: true, tracking: mock });

  const result = await query(
    `SELECT id, items, payment, payment_status, created_at FROM orders WHERE id = $1`,
    [trackingId],
  );
  const row = result.rows[0];
  if (!row) return Response.json({ ok: false, error: "NOT_FOUND" }, { status: 404 });
  return Response.json({ ok: true, tracking: trackingFor(row) });
}
