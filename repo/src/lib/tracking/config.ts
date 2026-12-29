/** On by default — set NEXT_PUBLIC_ENABLE_TRACKING=false at build time to disable tags. */
export const trackingEnabled =
  process.env.NEXT_PUBLIC_ENABLE_TRACKING !== "false";
