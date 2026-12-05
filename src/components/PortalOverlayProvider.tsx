"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CommandPalette } from "@/components/CommandPalette";
import { ContributeFollowUpModal } from "@/components/ContributeFollowUpModal";
import { FilePreviewModal } from "@/components/FilePreviewModal";
import { subjects } from "@/data/subjects";
import type { DisplayResource } from "@/lib/resources";

type PortalOverlayContextValue = {
  openSearch: (initialQuery?: string) => void;
  openPreview: (resource: DisplayResource) => void;
};

const PortalOverlayContext = createContext<PortalOverlayContextValue | null>(
  null
);

export function usePortalOverlay(): PortalOverlayContextValue {
  const ctx = useContext(PortalOverlayContext);
  if (!ctx) {
    throw new Error(
      "usePortalOverlay must be used inside PortalOverlayProvider"
    );
  }
  return ctx;
}

/**
 * Provides global Ctrl+K Command Palette and File Preview Modal access
 * to the Navbar, Landing Page, and upcoming subpages.
 */
export function PortalOverlayProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState("");
  const [previewResource, setPreviewResource] =
    useState<DisplayResource | null>(null);

  const openSearch = useCallback((query = "") => {
    setInitialQuery(query);
    setSearchOpen(true);
  }, []);

  const openPreview = useCallback((resource: DisplayResource) => {
    setPreviewResource(resource);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setInitialQuery("");
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const subjectBySlug = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s.name])),
    []
  );

  const value = useMemo(
    () => ({ openSearch, openPreview }),
    [openSearch, openPreview]
  );

  return (
    <PortalOverlayContext.Provider value={value}>
      {children}

      <CommandPalette
        open={searchOpen}
        initialQuery={initialQuery}
        onClose={() => setSearchOpen(false)}
        onSelectResource={(resource) => setPreviewResource(resource)}
      />

      <FilePreviewModal
        resource={previewResource}
        subjectName={
          previewResource
            ? subjectBySlug.get(previewResource.subjectSlug)
            : undefined
        }
        onClose={() => setPreviewResource(null)}
      />

      <ContributeFollowUpModal />
    </PortalOverlayContext.Provider>
  );
}
