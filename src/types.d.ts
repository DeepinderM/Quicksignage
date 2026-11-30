export {};

declare global {
  interface Window {
    // Small surface for scripts outside React — currently used by the
    // GoHighLevel chat bot to open the callback form on after-hours handoff.
    // See components/sticky-cta.tsx.
    quickSignage?: {
      openCallback?: () => void;
    };
  }
}
