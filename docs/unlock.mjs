import { decryptDestination } from "./crypto.mjs";

const form = document.querySelector("form");
const password = document.querySelector("#password");
const status = document.querySelector("#status");
const open = form.querySelector("button");

async function getEnvelope() {
  const response = await fetch(new URL("./link.json", import.meta.url));
  if (!response.ok) throw new Error("Link data is unavailable.");
  const data = await response.json();
  if (data.version !== 1) throw new Error("Unsupported link data.");
  return data;
}

async function prepareForm() {
  if (!globalThis.crypto?.subtle) {
    status.textContent = "Open the HTTPS link in a current browser.";
    return;
  }
  let envelope;
  try {
    envelope = await getEnvelope();
  } catch {
    status.textContent = "The link is unavailable. Reload the page to try again.";
    return;
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (open.disabled) return;
    const entered = password.value;
    password.value = "";
    password.removeAttribute("aria-invalid");
    status.textContent = "";
    open.disabled = true;
    try {
      const destination = await decryptDestination(entered, envelope);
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

prepareForm();
measureAction().catch(() => { open.dataset.labelFit = "unavailable"; });
