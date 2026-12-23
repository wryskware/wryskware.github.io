// A string from the name to each project.
const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
svg.setAttribute("aria-hidden", "true");
document.body.append(svg);
const add = (tag, set) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(set)) e.setAttribute(k, v); svg.append(e); };
function draw() {
  svg.replaceChildren();
  const words = document.createRange();
  words.selectNodeContents(document.querySelector("h1"));
  const all = [...words.getClientRects()], right = Math.max(...all.map(r => r.right)), rows = [...document.querySelectorAll("li")], mid = (all[0].top + all.at(-1).bottom) / 2 + scrollY;
  rows.forEach((li, i) => {
    const b = li.querySelector("b").getBoundingClientRect(), c = getComputedStyle(li).getPropertyValue("--c"), x1 = right + scrollX + 16, y1 = mid + (i - (rows.length - 1) / 2) * 13, x2 = b.left + scrollX - 16, y2 = b.top + scrollY + 20, half = (x2 - x1) / 2;
    add("path", { d: `M${x1} ${y1} C${x1 + half} ${y1} ${x2 - half} ${y2} ${x2} ${y2}`, stroke: c });
    add("circle", { cx: x1, cy: y1, r: 4.5, fill: c });
    add("circle", { cx: x2, cy: y2, r: 4.5, fill: c });
  });
}
draw();
await document.fonts.ready;
draw();
new ResizeObserver(draw).observe(document.body);
