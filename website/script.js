const svgNS = "http://www.w3.org/2000/svg";
const chart = document.getElementById("chart");
const grid = chart.querySelector(".gridlines");
const labels = chart.querySelector(".axis-labels");
const slider = document.getElementById("traffic");
const output = document.getElementById("trafficValue");
const demandPath = document.getElementById("demandPath");
const scalePath = document.getElementById("scalePath");
const elasticPath = document.getElementById("elasticPath");
const demandDot = document.getElementById("demandDot");
const elasticDot = document.getElementById("elasticDot");
const playButton = document.getElementById("play");
const resetButton = document.getElementById("reset");
const W = 760, H = 340, left = 54, right = 20, topMargin = 22, bottom = 48;
const x = i => left + (W - left - right) * i / 11;
const y = v => topMargin + (H - topMargin - bottom) * (1 - v / 100);
const create = (tag, attrs, parent) => { const e = document.createElementNS(svgNS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); parent.appendChild(e); return e; };
for (let v = 0; v <= 100; v += 20) { create("line", { x1: left, y1: y(v), x2: W - right, y2: y(v), class: "gridline" }, grid); const t = create("text", { x: left - 12, y: y(v) + 4, "text-anchor": "end", class: "axis-text" }, labels); t.textContent = v; }
["Start", "Growth", "Promo", "Peak", "End"].forEach((s, i) => { const t = create("text", { x: left + (W - left - right) * i / 4, y: H - 16, "text-anchor": "middle", class: "axis-text" }, labels); t.textContent = s; });
let phase = 0, playing = false, raf = null;
function buildSeries(peak) {
  const base = [12, 14, 17, 22, 28, 35, 48, 70, 96, 76, 35, 18];
  const demand = base.map(v => Math.max(8, Math.min(100, v * peak / 96)));
  // Planned capacity changes in steps and remains provisioned through the scenario.
  const scalable = [20, 20, 30, 30, 40, 40, 55, 55, 75, 75, 75, 75];
  // Elastic capacity follows demand with a small response lag and a safety margin.
  const elastic = demand.map((v, i) => Math.min(100, Math.max(18, (i === 0 ? 18 : demand[i - 1] * 0.78 + v * 0.22) + 7)));
  return { demand, scalable, elastic };
}
function path(values) { return values.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" "); }
function render() {
  const peak = Number(slider.value) / 100;
  const data = buildSeries(peak);
  demandPath.setAttribute("d", path(data.demand));
  scalePath.setAttribute("d", path(data.scalable));
  elasticPath.setAttribute("d", path(data.elastic));
  const idx = Math.min(11, Math.floor(phase));
  demandDot.setAttribute("cx", x(idx)); demandDot.setAttribute("cy", y(data.demand[idx]));
  elasticDot.setAttribute("cx", x(idx)); elasticDot.setAttribute("cy", y(data.elastic[idx]));
  output.textContent = Number(slider.value).toLocaleString() + " visitors/min";
}
function animate() { if (!playing) return; phase += 0.035; if (phase > 11) { phase = 0; } render(); raf = requestAnimationFrame(animate); }
slider.addEventListener("input", () => { phase = 0; render(); });
playButton.addEventListener("click", () => { playing = !playing; playButton.textContent = playing ? "Ⅱ Pause traffic cycle" : "▶ Play traffic cycle"; if (playing) animate(); else cancelAnimationFrame(raf); });
resetButton.addEventListener("click", () => { playing = false; cancelAnimationFrame(raf); phase = 0; slider.value = 5000; playButton.textContent = "▶ Play traffic cycle"; render(); });
render();
