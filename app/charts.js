// charts.js — the site's two charts, drawn as inline SVG from the figures in data.js.
// One job: geometry. No library, no canvas, nothing fetched — the strings built here
// are dropped into the page by the views, and they print and scale cleanly.

// A donut of parts: [{label, value, color}]. The hole carries a centre label
// (two lines: a figure and its caption), set by the caller.
export function donutChart(parts, centreTop, centreBottom, size = 220) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const r = 80, c = 2 * Math.PI * r, cx = 110, cy = 110;
  let offset = 0;
  const arcs = parts.map((p) => {
    const frac = p.value / total;
    const dash = Math.max(frac * c - 3, 0);
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="30"
      stroke-dasharray="${dash.toFixed(1)} ${(c - dash).toFixed(1)}"
      stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})">
      <title>${p.label}: ${frac.toFixed(3)}</title></circle>`;
    offset += frac * c;
    return el;
  }).join('');
  return `<svg class="chart donut" viewBox="0 0 220 220" width="${size}" height="${size}" role="img"
    aria-label="Donut chart: ${parts.map((p) => p.label).join(', ')}">
    ${arcs}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-figure">${centreTop}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-caption">${centreBottom}</text>
  </svg>`;
}

// Grouped bars for the last three months: money in against money out, one pair
// per month. rows: [{label, inValue, outValue}].
export function cashflowBars(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.inValue, r.outValue))) || 1;
  const H = 150, base = 168, groupW = 120, barW = 40;
  const parts = [];
  rows.forEach((row, i) => {
    const x0 = 30 + i * groupW;
    const inH = Math.round((row.inValue / max) * H);
    const outH = Math.round((row.outValue / max) * H);
    parts.push(`<rect x="${x0}" y="${base - inH}" width="${barW}" height="${inH}" rx="4" class="bar-in"></rect>`);
    parts.push(`<rect x="${x0 + barW + 8}" y="${base - outH}" width="${barW}" height="${outH}" rx="4" class="bar-out"></rect>`);
    parts.push(`<text x="${x0 + barW + 4}" y="${base + 20}" text-anchor="middle" class="bar-label">${row.label}</text>`);
  });
  return `<svg class="chart bars" viewBox="0 0 400 196" role="img" aria-label="Bar chart of income against spending for the last three months">
    <line x1="16" y1="${base}" x2="392" y2="${base}" class="bar-axis"></line>
    ${parts.join('')}
  </svg>`;
}

// A plain progress bar with an accessible name; `tone` picks the colour
// (ok / watch / over) so a budget line reads at a glance.
export function progressBar(pct, tone, label) {
  const width = Math.max(0, Math.min(pct, 100)).toFixed(1);
  return `<div class="bar-track" role="img" aria-label="${label}">
    <div class="bar-fill tone-${tone}" style="width:${width}%"></div>
  </div>`;
}
