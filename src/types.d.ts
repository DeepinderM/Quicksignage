export {};

declare global {
  interface Window {
    // Small surface for scripts outside React — currently used by the
    // GoHighLevel chat bot to open the callback form on after-hours handoff.
    // See components/sticky-cta.tsx.
    quickSignage?: {
      openCallback?: () => void;
    };
    // Analytics globals (see lib/tracking.ts). All optional: a blocked or
    // not-yet-loaded tag must never break a form submission.
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    oaiq?: (...args: unknown[]) => void;
    __qsLeadLast?: number;
  }
}
