const SNAP_SCRIPT_URL = "https://sc-static.net/scevent.min.js";
const SNAP_SCRIPT_MARKER = "data-7l-snap-pixel";
const initializedPixelIds = new Set<string>();

type SnaptrFn = {
  (...args: unknown[]): void;
  handleRequest?: (...args: unknown[]) => void;
  queue: unknown[];
};

declare global {
  interface Window {
    snaptr?: SnaptrFn;
  }
}

function loadSnapScript(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (document.querySelector(`script[${SNAP_SCRIPT_MARKER}]`)) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const firstScript = document.getElementsByTagName("script")[0];
    if (!firstScript?.parentNode) {
      resolve();
      return;
    }

    if (!window.snaptr) {
      const snaptr = function (...args: unknown[]) {
        if (snaptr.handleRequest) {
          snaptr.handleRequest.apply(snaptr, args);
        } else {
          snaptr.queue.push(args);
        }
      } as SnaptrFn;
      snaptr.queue = [];
      window.snaptr = snaptr;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = SNAP_SCRIPT_URL;
    script.setAttribute(SNAP_SCRIPT_MARKER, "1");
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Snap Pixel script failed to load"));
    firstScript.parentNode.insertBefore(script, firstScript);
  });
}

export async function initSnapPixel(
  pixelId: string,
  eventName: string,
): Promise<void> {
  if (typeof window === "undefined" || !pixelId || !eventName) return;
  if (initializedPixelIds.has(pixelId)) return;

  try {
    await loadSnapScript();
    window.snaptr?.("init", pixelId);
    window.snaptr?.("track", eventName);
    initializedPixelIds.add(pixelId);
  } catch {
    /* tracking must never break the app */
  }
}
