const addressKey = `jellyfin-home:${new URL("./", import.meta.url).pathname}:destination`;
const form = document.querySelector("form");
const password = document.querySelector("#password");
const remember = document.querySelector("#remember");
const status = document.querySelector("#status");
const open = form.querySelector("button");

function restoreDestination() {
  try {
    if (new URL(location.href).searchParams.has("unlock")) {
      localStorage.removeItem(addressKey);
      return;
    }
    const stored = localStorage.getItem(addressKey);
    if (!stored) return;
    const destination = new URL(stored);
    if (destination.protocol === "http:" && !destination.username && !destination.password) {
      return destination.href;
    }
  } catch {
    // The form still works when storage is disabled or cleared.
  }
}

async function getEnvelope() {
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 4_000);
  try {
    const response = await fetch(new URL("./link.json", import.meta.url), {
      cache: "no-store", signal: controller.signal,
    });
    if (!response.ok) throw new Error("Link data is unavailable.");
    const data = await response.json();
    if (data.version !== 1) throw new Error("Unsupported link data.");
    return data;
  } finally {
    clearTimeout(deadline);
  }
}

function prepareForm() {
  if (!globalThis.crypto?.subtle) {
    status.textContent = "Open the HTTPS link in a current browser.";
    return;
  }
  const prefetchAt = performance.now();
  let prefetched = getEnvelope().catch(() => null);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (open.disabled) return;
    const entered = password.value;
    password.value = "";
    password.removeAttribute("aria-invalid");
    status.textContent = "Opening Jellyfin…";
    open.disabled = true;
    const initialRequest = prefetched;
    prefetched = null;
    let envelope;
    try {
      envelope = await (initialRequest && performance.now() - prefetchAt < 15_000
        ? initialRequest : getEnvelope());
      if (!envelope) throw new Error("Link data is unavailable.");
    } catch {
      status.textContent = "The link is unavailable. Check your internet connection and try again.";
      open.disabled = false;
      password.focus();
      return;
    }
    try {
      const { decryptDestination } = await import("./crypto.mjs");
      const destination = await decryptDestination(entered, envelope);
      if (remember.checked) {
        try {
          localStorage.setItem(addressKey, destination);
        } catch {
          // A storage error does not prevent this launch.
        }
      }
      location.replace(destination);
    } catch (error) {
      status.textContent = error.name === "OperationError"
        ? "That password did not open the link."
        : "The link could not be opened.";
      password.setAttribute("aria-invalid", "true");
      open.disabled = false;
      password.focus();
    }
  });
  open.disabled = false;
}

async function measureAction() {
  const { prepareWithSegments, measureLineStats, measureNaturalWidth } =
    await import("./vendor/pretext/layout.js");
  await document.fonts.ready;
  let styleKey;
  let prepared;
  new ResizeObserver(([entry]) => {
    const style = getComputedStyle(open);
    const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
    const key = `${font}/${letterSpacing}`;
    if (key !== styleKey) {
      prepared = prepareWithSegments(open.textContent, font, { letterSpacing });
      styleKey = key;
    }
    const { width, height } = entry.contentRect;
    const lines = measureLineStats(prepared, width).lineCount;
    const fits = lines === 1 && measureNaturalWidth(prepared) <= width - 1
      && Number.parseFloat(style.lineHeight) <= height + 1;
    open.dataset.labelFit = fits ? "single-line" : "wrap";
  }).observe(open);
}

const storedDestination = restoreDestination();
if (storedDestination) {
  status.textContent = "Opening Jellyfin…";
  location.replace(storedDestination);
} else {
  prepareForm();
  measureAction().catch(() => { open.dataset.labelFit = "unavailable"; });
  navigator.serviceWorker?.register(new URL("./sw.js", import.meta.url), { updateViaCache: "none" })
    .catch((error) => console.warn("The app could not cache its sign-in page.", error));
}
