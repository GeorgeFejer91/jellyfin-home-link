export async function measureAction(action) {
  try {
    const { prepareWithSegments, measureLineStats, measureNaturalWidth } =
      await import("./vendor/pretext/layout.js");
    await document.fonts.ready;
    let styleKey;
    let prepared;
    new ResizeObserver(([entry]) => {
      const style = getComputedStyle(action);
      const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
      const key = `${font}/${letterSpacing}`;
      if (key !== styleKey) {
        prepared = prepareWithSegments(action.textContent, font, { letterSpacing });
        styleKey = key;
      }
      const { width, height } = entry.contentRect;
      const lines = measureLineStats(prepared, width).lineCount;
      const fits = lines === 1 && measureNaturalWidth(prepared) <= width - 1
        && Number.parseFloat(style.lineHeight) <= height + 1;
      action.dataset.labelFit = fits ? "single-line" : "wrap";
    }).observe(action);
  } catch {
    action.dataset.labelFit = "unavailable";
  }
}
