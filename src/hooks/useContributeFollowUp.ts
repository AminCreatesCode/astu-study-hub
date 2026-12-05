"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "aec_mca_contribute_pending";
const MIN_AWAY_MS = 5000;
const THANK_YOU_AUTOCLOSE_MS = 4000;

export type ContributeFollowUpStep =
  | "closed"
  | "prompt"
  | "submitted"
  | "not_yet";

type StoredFlag = {
  clickedAt: number;
  awayAt?: number;
};

function readFlag(): StoredFlag | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredFlag>;
    if (typeof parsed.clickedAt === "number") {
      return {
        clickedAt: parsed.clickedAt,
        awayAt: typeof parsed.awayAt === "number" ? parsed.awayAt : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function writeFlag(flag: StoredFlag): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(flag));
  } catch {
    // Ignore storage errors (e.g. private mode / blocked sessionStorage)
  }
}

function clearFlag(): void {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Records that a Contribute link was clicked so the follow-up modal can
 * appear when the user returns to this tab after at least 5 seconds.
 */
export function markContributeOpened(): void {
  const now = Date.now();
  writeFlag({ clickedAt: now, awayAt: now });
}

/**
 * Hook that tracks returning from the Contribute Google Form tab and manages
 * the follow-up popup state machine.
 */
export function useContributeFollowUp() {
  const [step, setStep] = useState<ContributeFollowUpStep>("closed");

  const dismiss = useCallback(() => {
    clearFlag();
    setStep("closed");
  }, []);

  const handleSubmitted = useCallback(() => {
    clearFlag();
    setStep("submitted");
  }, []);

  const handleNotYet = useCallback(() => {
    setStep("not_yet");
  }, []);

  const handleReopenForm = useCallback(() => {
    markContributeOpened();
    setStep("closed");
  }, []);

  // Track leaving and returning via visibilitychange + focus
  useEffect(() => {
    const recordAway = () => {
      const current = readFlag();
      if (!current) return;
      writeFlag({ ...current, awayAt: Date.now() });
    };

    const checkReturn = () => {
      if (document.visibilityState === "hidden") return;
      if (step !== "closed") return;

      const flag = readFlag();
      if (!flag) return;

      const leftTime = flag.awayAt ?? flag.clickedAt;
      if (Date.now() - leftTime >= MIN_AWAY_MS) {
        setStep("prompt");
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        recordAway();
      } else {
        checkReturn();
      }
    };

    const onWindowBlur = () => {
      recordAway();
    };

    const onWindowFocus = () => {
      checkReturn();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("focus", onWindowFocus);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("focus", onWindowFocus);
    };
  }, [step]);

  // Auto-close the thank-you view after a few seconds
  useEffect(() => {
    if (step !== "submitted") return;
    const timer = window.setTimeout(() => {
      setStep("closed");
    }, THANK_YOU_AUTOCLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [step]);

  return {
    step,
    dismiss,
    handleSubmitted,
    handleNotYet,
    handleReopenForm,
  };
}
