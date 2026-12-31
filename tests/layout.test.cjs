const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const graph = JSON.parse(html.match(/const G=(.*?);\n/s)[1]);
const rendererSource = html.slice(
  html.indexOf("const PROJECT_ACCENTS"),
  html.indexOf("const select=")
);
const render = new Function(rendererSource + ";return renderTopology")();

for (const view of graph.views) {
  test(view.id + ": nodes are inside the canvas and do not overlap", () => {
    for (const n of view.nodes) {
      assert.ok(n.x - n.w / 2 >= 0 && n.x + n.w / 2 <= view.w, n.id + " x bounds");
      assert.ok(n.y - n.h / 2 >= 0 && n.y + n.h / 2 <= view.h, n.id + " y bounds");
    }
    for (let i = 0; i < view.nodes.length; i++) {
      for (let j = i + 1; j < view.nodes.length; j++) {
        const a = view.nodes[i], b = view.nodes[j];
        const overlap = Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 20
          && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + 20;
        assert.ok(!overlap, a.id + " overlaps " + b.id);
      }
    }
  });
  test(view.id + ": connectors avoid unrelated nodes", () => {
    const svg = render(view, graph);
    const paths = [...svg.matchAll(/<path class="edge" data-edge="(\d+)" d="([^"]+)"/g)];
    assert.equal(paths.length, view.edges.length);
    for (const match of paths) {
      const edge = view.edges[Number(match[1])];
      const values = match[2].match(/-?\d+(?:\.\d+)?/g).map(Number);
      assert.equal(values.length, 6);
      const [x0, y0, cx, cy, x1, y1] = values;
      for (const n of view.nodes) {
        if (n.id === edge.a || n.id === edge.b) continue;
        for (let step = 0; step <= 100; step++) {
          const t = step / 100, u = 1 - t;
          const x = u*u*x0 + 2*u*t*cx + t*t*x1;
          const y = u*u*y0 + 2*u*t*cy + t*t*y1;
          assert.ok(Math.abs(x - n.x) >= n.w / 2 + 3 || Math.abs(y - n.y) >= n.h / 2 + 3,
            edge.a + " → " + edge.b + " intersects " + n.id);
        }
      }
    }
  });
}
test("execution: validation, persistence and receipt are evenly aligned", () => {
  const view = graph.views.find(v => v.id === "execution");
  const [v, w, e] = ["V", "W", "E"].map(id => view.nodes.find(n => n.id === id));
  assert.equal(v.y, w.y);
  assert.equal(w.y, e.y);
  assert.equal(w.x - v.x, e.x - w.x);
  assert.ok(w.x > v.x && e.x > w.x);
});
