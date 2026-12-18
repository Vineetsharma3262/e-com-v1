"use client";

import { useState } from "react";
import { useShop } from "@/components/ShopProvider";
import { fieldClass } from "@/components/AuthShell";
import { formatINR } from "@/lib/site";

const STEP_LABEL = {
  placed: "trackPlaced",
  confirmed: "trackConfirmed",
  packed: "trackPacked",
  shipped: "trackShipped",
  out: "trackOut",
  delivered: "trackDelivered",
};

const PAY_METHOD = {
  upi: "trackPayUpi",
  cod: "trackPayCod",
  card: "trackPayCard",
};

function formatWhen(iso, lang) {
  if (!iso) return "";
  return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function OrderTrackingView() {
  const { t, lang } = useShop();
  const [step, setStep] = useState("id");
  const [trackingId, setTrackingId] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tracking, setTracking] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  function reset() {
    setStep("id");
    setTrackingId("");
    setCode("");
    setError("");
    setTracking(null);
    setShowDetails(false);
  }

  function onTrack(event) {
    event.preventDefault();
    const id = trackingId.trim();
    if (id.length < 6) {
      setError(t("trackNotFound"));
      return;
    }
    setError("");
    setCode("");
    setTracking(null);
    setShowDetails(false);
    setStep("otp");
  }

  async function onVerify(event) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code.trim())) {
      setError(t("trackInvalidCode"));
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/tracking/${encodeURIComponent(trackingId.trim())}`);
      const data = await response.json().catch(() => ({ ok: false }));
      if (!data.ok) {
        setTracking(null);
        setError(t("trackNotFound"));
        setStep("status");
        return;
      }
      setTracking(data.tracking);
      setShowDetails(false);
      setStep("status");
    } catch {
      setTracking(null);
      setError(t("trackNotFound"));
      setStep("status");
    } finally {
      setBusy(false);
    }
  }

  const currentStep = tracking?.steps?.find((item) => item.id === tracking.current);

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-12">
      <h1 className="font-serif text-4xl font-semibold">{t("trackTitle")}</h1>
      <p className="mt-2 text-muted">{t("trackSubtitle")}</p>

      {step === "id" && (
        <form onSubmit={onTrack} className="mt-8 grid gap-4 rounded-3xl border border-line bg-card p-6 sm:p-8">
          <label className="grid gap-1.5 text-sm font-semibold">
            {t("trackIdLabel")}
            <input
              value={trackingId}
              onChange={(event) => setTrackingId(event.target.value)}
              required
              autoComplete="off"
              className={fieldClass}
            />
          </label>
          {error ? <p className="text-sm font-semibold text-accent">{error}</p> : null}
          <button type="submit" className="rounded-full bg-ink px-5 py-3 font-semibold text-bg hover:bg-accent hover:text-white">
            {t("trackAction")}
          </button>
        </form>
      )}

      {step === "otp" && (
        <form onSubmit={onVerify} className="mt-8 grid gap-4 rounded-3xl border border-line bg-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold">{t("trackOtpTitle")}</h2>
          <p className="text-sm text-muted">{t("trackOtpSubtitle")}</p>
          <label className="grid gap-1.5 text-sm font-semibold">
            {t("trackOtpLabel")}
            <input
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              required
              className={`${fieldClass} tracking-[0.4em]`}
            />
          </label>
          {error ? <p className="text-sm font-semibold text-accent">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-ink px-5 py-3 font-semibold text-bg hover:bg-accent hover:text-white disabled:opacity-60"
          >
            {busy ? t("pleaseWait") : t("trackVerify")}
          </button>
        </form>
      )}

      {step === "status" && (
        <div className="mt-8 rounded-3xl border border-line bg-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold">{t("trackStatus")}</h2>
          {error ? <p className="mt-4 text-sm font-semibold text-accent">{error}</p> : null}
          {tracking ? (
            <>
              <p className="mt-3 text-sm text-muted">
                {t("trackIdLabel")}: <span className="font-semibold text-ink">{tracking.id}</span>
              </p>
              {tracking.demo ? (
                <p className="mt-1 text-sm text-muted">
                  {t("trackCarrier")}: <span className="font-semibold text-ink">{tracking.carrier}</span>
                  {tracking.expected ? ` · ${t("trackExpected")} ${formatWhen(tracking.expected, lang)}` : ""}
                </p>
              ) : (
                <p className="mt-1 text-sm text-muted">
                  {tracking.paymentStatus === "paid" || tracking.paymentStatus === "cod"
                    ? t("trackConfirmed")
                    : t("trackAwaiting")}
                  {tracking.itemCount ? ` · ${tracking.itemCount} ${t("items")}` : ""}
                </p>
              )}
              <p className="mt-4 text-lg font-semibold">{t(STEP_LABEL[tracking.current] || "trackPlaced")}</p>
              {currentStep?.at ? <p className="text-sm text-muted">{formatWhen(currentStep.at, lang)}</p> : null}
              <ol className="mt-6">
                {tracking.steps.map((item, index) => {
                  const last = index === tracking.steps.length - 1;
                  const detail = item.detail?.[lang] || item.detail?.en;
                  return (
                    <li key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
                      {last ? null : (
                        <span
                          className={`absolute left-[7px] top-4 h-[calc(100%-0.4rem)] border-l-2 ${item.done ? "border-solid border-accent" : "border-dotted border-line"}`}
                          aria-hidden
                        />
                      )}
                      <span
                        className={`relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${item.done ? "border-accent bg-accent" : "border-line bg-card"}`}
                        aria-hidden
                      />
                      <div>
                        <p className={item.id === tracking.current ? "font-semibold text-ink" : "text-muted"}>
                          {t(STEP_LABEL[item.id] || "trackPlaced")}
                        </p>
                        {item.done && item.at ? <p className="text-xs text-muted">{formatWhen(item.at, lang)}</p> : null}
                        {detail && (item.done || item.id === tracking.current) ? (
                          <p className="mt-0.5 text-sm text-muted">{detail}</p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
              {tracking.demo ? (
                <>
                  <button
                    type="button"
                    onClick={() => setShowDetails((open) => !open)}
                    className="mt-6 w-full rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-ink"
                  >
                    {showDetails ? t("trackHideDetails") : t("trackViewDetails")}
                  </button>
                  {showDetails ? (
                    <div className="mt-4 grid gap-4 border-t border-line pt-4 text-sm">
                      <p className="text-muted">
                        {t("trackOrderNo")}: <span className="font-semibold text-ink">{tracking.orderId}</span>
                      </p>
                      <ul className="grid gap-3">
                        {tracking.items.map((item) => (
                          <li key={`${item.name}-${item.size}`} className="flex gap-3">
                            <img src={item.image} alt="" className="h-20 w-16 rounded-xl object-cover" />
                            <div>
                              <p className="font-semibold">{item.name}</p>
                              <p className="text-muted">
                                {t("trackSize")} {item.size} · {t("trackQty")} {item.qty}
                              </p>
                              <p className="font-semibold">{formatINR(item.price * item.qty)}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div>
                        <p className="font-semibold">{t("trackShipTo")}</p>
                        <p className="mt-1">{tracking.address.name}</p>
                        {tracking.address.lines.map((line) => (
                          <p key={line} className="text-muted">
                            {line}
                          </p>
                        ))}
                        <p className="mt-1 text-muted">
                          {t("trackPhone")}: <span className="text-ink">{tracking.address.phone}</span>
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold">{t("trackPayment")}</p>
                        <p className="mt-1 text-muted">
                          {t(PAY_METHOD[tracking.payment.method] || "trackPayment")} ·{" "}
                          {tracking.payment.status === "cod" ? t("trackPayOnDelivery") : t("trackPaid")}
                        </p>
                        <p className="text-muted">{tracking.payment.detail?.[lang] || tracking.payment.detail?.en}</p>
                      </div>
                      <dl className="grid gap-1 border-t border-line pt-3">
                        <div className="flex justify-between">
                          <dt className="text-muted">{t("trackSubtotal")}</dt>
                          <dd>{formatINR(tracking.subtotal)}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted">{t("trackShipping")}</dt>
                          <dd>{tracking.shipping ? formatINR(tracking.shipping) : t("trackFree")}</dd>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <dt>{t("trackTotal")}</dt>
                          <dd>{formatINR(tracking.total)}</dd>
                        </div>
                      </dl>
                    </div>
                  ) : null}
                </>
              ) : null}
            </>
          ) : null}
          <button type="button" onClick={reset} className="mt-6 text-sm font-semibold text-accent">
            {t("trackTryAnother")}
          </button>
        </div>
      )}
    </div>
  );
}
