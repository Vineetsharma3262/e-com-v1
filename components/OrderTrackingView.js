"use client";

import { useState } from "react";
import { useShop } from "@/components/ShopProvider";
import { fieldClass } from "@/components/AuthShell";

const STEP_LABEL = {
  placed: "trackPlaced",
  confirmed: "trackConfirmed",
  packed: "trackPacked",
  shipped: "trackShipped",
  out: "trackOut",
  delivered: "trackDelivered",
};

export function OrderTrackingView() {
  const { t } = useShop();
  const [step, setStep] = useState("id");
  const [trackingId, setTrackingId] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tracking, setTracking] = useState(null);

  function reset() {
    setStep("id");
    setTrackingId("");
    setCode("");
    setError("");
    setTracking(null);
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
      setStep("status");
    } catch {
      setTracking(null);
      setError(t("trackNotFound"));
      setStep("status");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-12">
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
                {t("orderId")}: <span className="font-semibold text-ink">{tracking.id}</span>
              </p>
              <p className="mt-1 text-sm text-muted">
                {tracking.paymentStatus === "paid" || tracking.paymentStatus === "cod"
                  ? t("trackConfirmed")
                  : t("trackAwaiting")}
                {tracking.itemCount ? ` · ${tracking.itemCount} ${t("items")}` : ""}
              </p>
              <ol className="mt-6 grid gap-3">
                {tracking.steps.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 text-sm">
                    <span
                      className={`grid h-3 w-3 shrink-0 rounded-full ${item.done ? "bg-accent" : "border border-line bg-bg"}`}
                      aria-hidden
                    />
                    <span className={item.id === tracking.current ? "font-semibold text-ink" : "text-muted"}>
                      {t(STEP_LABEL[item.id])}
                    </span>
                  </li>
                ))}
              </ol>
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
