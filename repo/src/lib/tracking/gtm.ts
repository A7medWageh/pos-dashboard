const GTM_MARKER = "data-7l-gtm";

export function injectGoogleTagManager(gtmId: string): void {
  if (typeof document === "undefined" || !gtmId) return;
  if (document.querySelector(`script[${GTM_MARKER}]`)) return;

  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.setAttribute(GTM_MARKER, gtmId);
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);

  if (document.querySelector(`iframe[${GTM_MARKER}]`)) return;

  const noscript = document.createElement("noscript");
  const iframe = document.createElement("iframe");
  iframe.setAttribute(GTM_MARKER, gtmId);
  iframe.src = `https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`;
  iframe.height = "0";
  iframe.width = "0";
  iframe.style.display = "none";
  iframe.style.visibility = "hidden";
  noscript.appendChild(iframe);
  document.body.insertBefore(noscript, document.body.firstChild);
}
