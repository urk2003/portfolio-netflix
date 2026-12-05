import { useEffect, useMemo, useRef, useState } from "react";

// ---- layout constants (SVG user units) ----
const PAD = 14;
const NODE_W = 164;
const MIN_NODE_H = 52;
const LINE_H = 16;
const GAP_Y = 28;
const MIN_GAP_X = 90;
const DUMMY_H = 28;
const MAX_CHARS = 16; // wrap width; 16 wide capitals (~8.8px at 13px) still fit inside NODE_W
const EDGE_LABEL_CHAR_W = 6.4;
const LANE_H = 16;
const ARROW = 8;
const CYL_RY = 8;

const KINDS = ["actor", "service", "data", "output"];

const KIND_STYLE = {
  actor: { fill: "#262626", stroke: "#a3a3a3", text: "#e5e5e5" },
  service: { fill: "#1f1214", stroke: "#dc2626", text: "#f5f5f5" },
  data: { fill: "#1c1c1c", stroke: "#d4d4d4", text: "#e5e5e5" },
  output: { fill: "#dc2626", stroke: "#dc2626", text: "#ffffff" },
};

function wrapLabel(label) {
  const lines = [];
  let cur = "";
  for (const raw of String(label).split(/\s+/).filter(Boolean)) {
    let word = raw;
    while (word.length > MAX_CHARS) {
      if (cur) {
        lines.push(cur);
        cur = "";
      }
      lines.push(word.slice(0, MAX_CHARS));
      word = word.slice(MAX_CHARS);
    }
    if (!cur) cur = word;
    else if ((cur + " " + word).length <= MAX_CHARS) cur += " " + word;
    else {
      lines.push(cur);
      cur = word;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [""];
}

// Tolerant of unknown ids, duplicates, self-loops, cycles and disconnected nodes.
function layoutDiagram(diagram) {
  const seen = new Set();
  const nodes = [];
  for (const n of diagram?.nodes ?? []) {
    if (!n || n.id == null || seen.has(n.id)) continue;
    seen.add(n.id);
    const kind = KINDS.includes(n.kind) ? n.kind : "service";
    const lines = wrapLabel(n.label ?? n.id);
    const h = Math.max(
      MIN_NODE_H,
      lines.length * LINE_H + 20 + (kind === "data" ? CYL_RY * 2 : 0),
    );
    nodes.push({ id: n.id, label: n.label ?? String(n.id), kind, lines, h, w: NODE_W });
  }
  const byId = new Map(nodes.map((n) => [n.id, n]));

  const edgeKeys = new Set();
  const edges = [];
  for (const e of diagram?.edges ?? []) {
    if (!e || !byId.has(e.from) || !byId.has(e.to) || e.from === e.to) continue;
    const key = `${e.from}\u0000${e.to}`;
    if (edgeKeys.has(key)) continue;
    edgeKeys.add(key);
    edges.push({ from: e.from, to: e.to, label: e.label || "" });
  }

  // 1. Find back edges (cycles) with DFS; they are drawn separately.
  const out = new Map(nodes.map((n) => [n.id, []]));
  edges.forEach((e, i) => out.get(e.from).push(i));
  const state = new Map(); // 1 = on stack, 2 = done
  const back = new Set();
  const visit = (id) => {
    state.set(id, 1);
    for (const i of out.get(id)) {
      const to = edges[i].to;
      if (state.get(to) === 1) back.add(i);
      else if (!state.get(to)) visit(to);
    }
    state.set(id, 2);
  };
  for (const n of nodes) if (!state.get(n.id)) visit(n.id);

  // 2. Longest-path layering over the remaining DAG.
  const layer = new Map(nodes.map((n) => [n.id, 0]));
  for (let pass = 0; pass < nodes.length; pass++) {
    let changed = false;
    edges.forEach((e, i) => {
      if (back.has(i)) return;
      const l = layer.get(e.from) + 1;
      if (l > layer.get(e.to)) {
        layer.set(e.to, l);
        changed = true;
      }
    });
    if (!changed) break;
  }
  const layerCount = nodes.length ? Math.max(...layer.values()) + 1 : 0;

  // 3. Build layers with dummy slots for edges that span more than one layer.
  const layers = Array.from({ length: layerCount }, () => []);
  for (const n of nodes) {
    n.layer = layer.get(n.id);
    layers[n.layer].push(n);
  }
  const chains = []; // per forward edge: list of items from source to target
  const preds = new Map(); // item -> items in previous layer
  const addPred = (item, p) => {
    if (!preds.has(item)) preds.set(item, []);
    preds.get(item).push(p);
  };
  edges.forEach((e, i) => {
    if (back.has(i)) return;
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    const chain = [a];
    for (let l = a.layer + 1; l < b.layer; l++) {
      const d = { dummy: true, h: DUMMY_H, layer: l };
      layers[l].push(d);
      chain.push(d);
    }
    chain.push(b);
    for (let k = 1; k < chain.length; k++) addPred(chain[k], chain[k - 1]);
    chains[i] = chain;
  });

  // 4. Order within layers (barycenter of predecessors) and assign coordinates.
  const maxLabel = edges.reduce(
    (m, e) => Math.max(m, e.label ? e.label.length * EDGE_LABEL_CHAR_W + 12 : 0),
    0,
  );
  const gapX = Math.max(MIN_GAP_X, Math.ceil(maxLabel + 36));
  const heights = layers.map((items) =>
    items.reduce((s, it) => s + it.h, 0) + Math.max(0, items.length - 1) * GAP_Y,
  );
  const contentH = Math.max(0, ...heights);
  const centerY = PAD + contentH / 2;

  layers.forEach((items, l) => {
    if (l > 0) {
      const key = new Map();
      items.forEach((it) => {
        const ps = preds.get(it) ?? [];
        key.set(it, ps.length ? ps.reduce((s, p) => s + p.cy, 0) / ps.length : centerY);
      });
      items.sort((a, b) => key.get(a) - key.get(b)); // Array.sort is stable
    }
    let y = centerY - heights[l] / 2;
    for (const it of items) {
      it.x = PAD + l * (NODE_W + gapX);
      it.y = y;
      it.cy = y + it.h / 2;
      y += it.h + GAP_Y;
    }
  });

  // 5. Forward edge paths, smooth through dummy slots.
  const placed = edges.map((e, i) => {
    if (back.has(i)) return null;
    const chain = chains[i];
    const pts = chain.map((it, k) => {
      if (k === 0) return [it.x + NODE_W, it.cy];
      if (k === chain.length - 1) return [it.x - ARROW, it.cy];
      return [it.x + NODE_W / 2, it.cy];
    });
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let k = 1; k < pts.length; k++) {
      const [x0, y0] = pts[k - 1];
      const [x1, y1] = pts[k];
      const mx = (x0 + x1) / 2;
      d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
    }
    const last = chain[chain.length - 1];
    const mid = chain.length >> 1;
    return {
      ...e,
      d,
      arrow: `${last.x},${last.cy} ${last.x - ARROW},${last.cy - 4} ${last.x - ARROW},${last.cy + 4}`,
      label: e.label,
      // Multi-layer edges are labelled inside a dummy slot (clear of nodes); others mid-gap.
      lx: chain.length > 2 ? pts[mid][0] : (pts[0][0] + pts[1][0]) / 2,
      ly: chain.length > 2 ? pts[mid][1] : (pts[0][1] + pts[1][1]) / 2,
    };
  });

  // 6. Back edges: orthogonal route beneath the diagram.
  const bottom = PAD + contentH;
  let lane = 0;
  edges.forEach((e, i) => {
    if (!back.has(i)) return;
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    const laneY = bottom + 18 + lane * LANE_H;
    lane++;
    const sx = a.x + NODE_W / 2;
    const tx = b.x + NODE_W / 2;
    const ty = b.y + b.h + ARROW;
    placed[i] = {
      ...e,
      d: `M${sx},${a.y + a.h} V${laneY} H${tx} V${ty}`,
      arrow: `${tx},${b.y + b.h} ${tx - 4},${b.y + b.h + ARROW} ${tx + 4},${b.y + b.h + ARROW}`,
      lx: (sx + tx) / 2,
      ly: laneY,
    };
  });

  const width = layerCount
    ? PAD * 2 + layerCount * NODE_W + (layerCount - 1) * gapX
    : PAD * 2;
  const height = PAD * 2 + contentH + (lane ? 18 + lane * LANE_H : 0);

  return { nodes, edges: placed.filter(Boolean), width, height };
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function NodeShape({ n }) {
  const s = KIND_STYLE[n.kind];
  const cy = n.y + n.h / 2;
  const cx = n.x + NODE_W / 2;
  const shift = n.kind === "data" ? CYL_RY / 2 : 0;
  const w = NODE_W;
  let shape;
  if (n.kind === "data") {
    const rx = w / 2;
    const bodyTop = n.y + CYL_RY;
    const bodyBot = n.y + n.h - CYL_RY;
    shape = (
      <>
        <path
          d={`M${n.x},${bodyTop} A${rx},${CYL_RY} 0 0 1 ${n.x + w},${bodyTop} V${bodyBot} A${rx},${CYL_RY} 0 0 1 ${n.x},${bodyBot} Z`}
          fill={s.fill}
          stroke={s.stroke}
          strokeWidth="1.5"
        />
        <path
          d={`M${n.x},${bodyTop} A${rx},${CYL_RY} 0 0 0 ${n.x + w},${bodyTop}`}
          fill="none"
          stroke={s.stroke}
          strokeWidth="1.5"
        />
      </>
    );
  } else {
    shape = (
      <rect
        x={n.x}
        y={n.y}
        width={w}
        height={n.h}
        rx={n.kind === "actor" ? n.h / 2 : 8}
        fill={s.fill}
        stroke={s.stroke}
        strokeWidth="1.5"
      />
    );
  }
  return (
    <g data-node={n.id}>
      {shape}
      {n.lines.map((line, i) => (
        <text
          key={i}
          x={cx}
          y={cy + shift + (i - (n.lines.length - 1) / 2) * LINE_H}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="13"
          fontWeight="500"
          fill={s.text}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export default function ArchitectureDiagram({ diagram, title, caption = true }) {
  const layout = useMemo(() => layoutDiagram(diagram), [diagram]);
  const figRef = useRef(null);
  const [visible, setVisible] = useState(prefersReducedMotion);
  const reduced = useMemo(() => prefersReducedMotion(), []);

  useEffect(() => {
    if (visible) return undefined;
    const el = figRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  if (!layout.nodes.length) return null;

  const { nodes, edges, width, height } = layout;
  const labels = nodes.map((n) => n.label).join(", ");
  const ariaLabel = `${title ? `${title} architecture` : "Architecture"} diagram. Components: ${labels}.`;
  const fade = (delay) =>
    reduced
      ? undefined
      : { opacity: visible ? 1 : 0, transition: `opacity 400ms ease-out ${delay}ms` };

  return (
    <figure ref={figRef} className="m-0">
      <div
        className="overflow-x-auto rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        tabIndex={0}
        role="region"
        aria-label={`${title ? `${title} ` : ""}diagram, scrollable`}
      >
        <svg
          role="img"
          aria-label={ariaLabel}
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto block h-auto w-full"
          style={{ minWidth: Math.round(width * 0.8), maxWidth: width }}
        >
          <g fill="none" stroke="#737373" strokeWidth="1.5">
            {edges.map((e, i) => (
              <path
                key={i}
                d={e.d}
                pathLength="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: visible ? 0 : 1,
                  transition: reduced
                    ? "none"
                    : `stroke-dashoffset 700ms ease-out ${i * 120}ms`,
                }}
              />
            ))}
          </g>
          {edges.map((e, i) => (
            <polygon key={i} points={e.arrow} fill="#737373" style={fade(i * 120 + 500)} />
          ))}
          {nodes.map((n) => (
            <NodeShape key={n.id} n={n} />
          ))}
          {edges.map(
            (e, i) =>
              e.label && (
                <g key={i} style={fade(i * 120 + 350)}>
                  <rect
                    x={e.lx - (e.label.length * EDGE_LABEL_CHAR_W + 10) / 2}
                    y={e.ly - 9}
                    width={e.label.length * EDGE_LABEL_CHAR_W + 10}
                    height="18"
                    rx="4"
                    fill="#141414"
                  />
                  <text
                    x={e.lx}
                    y={e.ly}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="11"
                    fill="#a3a3a3"
                  >
                    {e.label}
                  </text>
                </g>
              ),
          )}
        </svg>
      </div>
      <ul aria-label="Legend" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400">
        {KINDS.filter((k) => nodes.some((n) => n.kind === k)).map((k) => (
          <li key={k} className="inline-flex items-center gap-1.5 capitalize">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-sm border"
              style={{ background: KIND_STYLE[k].fill, borderColor: KIND_STYLE[k].stroke }}
            />
            {k}
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-2 text-xs text-neutral-400">Conceptual overview</figcaption>}
    </figure>
  );
}
