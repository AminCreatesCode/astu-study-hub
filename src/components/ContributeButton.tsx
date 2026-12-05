"use client";

import type { ReactNode } from "react";
import { CONTRIBUTE_FORM_URL } from "@/data/constants";
import { markContributeOpened } from "@/hooks/useContributeFollowUp";

type ContributeButtonProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Reusable Contribute link that opens CONTRIBUTE_FORM_URL in a new tab
 * and records the sessionStorage flag for the follow-up modal.
 */
export function ContributeButton({
  children,
  className,
}: ContributeButtonProps) {
  return (
    <a
      href={CONTRIBUTE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={markContributeOpened}
      className={className}
    >
      {children}
    </a>
  );
}
