import { createAmbience } from "./ambience.mjs";

/**
 * Golden neural tissue drawn on a canvas, the same in every look of the portal.
 *
 * The network is grown once: cell bodies with branching dendrites, joined by
 * axons. At rest it is barely visible. A moving pointer excites what lies under
 * it: the impulse runs outwards along the branches within a few dozen
 * milliseconds, jumps over the axons to the next cells and, once the pointer
 * stops, dies away slowly. Now and then a cell fires on its own.
 *
 * With reduced motion nothing moves by itself: the network is a still picture
 * that only lights up around the pointer.
 *
 * The shade of gold comes from the `--color-neuron` tokens and `--ambience`
 * names what moves in the air; both are read again when the look changes.
 */
const STEP = 8;
const REACH = 210;
/** Pixels per millisecond. */
const SPEED = 1.5;
const RISE = 28;
const HOLD = 260;
const FADE = 950;
const FRAME = 1000 / 60;
const LEVELS = 6;
const WIDTHS = [0.55, 0.95, 1.6];

/** Small seeded generator: the same window always grows the same network. */
function generator(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fewer cells on a phone, more on a wide screen, never enough to slow it down. */
export function cellCount(width, height) {
  return Math.round(Math.min(100, Math.max(16, (width * height) / 15000)));
}

export function growNetwork(width, height) {
  const random = generator(7);
  const lines = [];
  const path = [];
  const weight = [];
  const owner = [];

  function segment(x1, y1, x2, y2, distance, thickness, cell) {
    lines.push(x1, y1, x2, y2);
    path.push(distance);
    weight.push(thickness);
    owner.push(cell);
  }

  function branch(x, y, angle, depth, distance, cell) {
    const steps = 4 + Math.floor(random() * 5) + (depth === 0 ? 2 : 0);
    let turn = (random() - 0.5) * 0.16;
    for (let i = 0; i < steps; i++) {
      turn += (random() - 0.5) * 0.22;
      turn *= 0.86;
      angle += turn;
      const nx = x + Math.cos(angle) * STEP;
      const ny = y + Math.sin(angle) * STEP;
      segment(x, y, nx, ny, distance, depth === 0 ? (i < 3 ? 2 : 1) : depth === 1 ? 1 : 0, cell);
      x = nx;
      y = ny;
      distance += STEP;
    }
    if (depth >= 3) return;
    const spread = 0.32 + random() * 0.4;
    branch(x, y, angle - spread, depth + 1, distance, cell);
    if (random() < 0.86) branch(x, y, angle + spread * (0.6 + random() * 0.6), depth + 1, distance, cell);
  }

  const total = cellCount(width, height);
  const cells = Array.from({ length: total }, (_, i) => ({
    x: ((0.5 + i * 0.7548776662) % 1) * width + (random() - 0.5) * 50,
    y: ((0.5 + i * 0.5698402909) % 1) * height + (random() - 0.5) * 50,
    size: 1.7 + random() * 1.7,
    from: 0,
    to: 0,
    axons: [],
  }));

  cells.forEach((cell, index) => {
    cell.from = path.length;
    const arms = 4 + Math.floor(random() * 3);
    const turn = random() * Math.PI * 2;
    for (let i = 0; i < arms; i++) {
      branch(cell.x, cell.y, turn + ((i + random() * 0.5) / arms) * Math.PI * 2, 0, 0, index);
    }
    cell.to = path.length;
  });

  cells.forEach((cell, index) => {
    const near = cells
      .map((other, target) => ({ target, distance: Math.hypot(other.x - cell.x, other.y - cell.y) }))
      .filter(({ target }) => target !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
    for (const { target, distance } of near) {
      const other = cells[target];
      const from = path.length;
      const steps = Math.max(3, Math.round(distance / STEP));
      // A long soft curve with a slight tremble, like a real fibre.
      const bow = (random() - 0.5) * distance * 0.45;
      const normalX = -(other.y - cell.y) / distance;
      const normalY = (other.x - cell.x) / distance;
      const wave = 2 + random() * 3;
      let x = cell.x;
      let y = cell.y;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const offset = Math.sin(t * Math.PI) * (bow + Math.sin(t * Math.PI * wave) * 5);
        const nx = cell.x + (other.x - cell.x) * t + normalX * offset;
        const ny = cell.y + (other.y - cell.y) * t + normalY * offset;
        segment(x, y, nx, ny, t * distance, 0, index);
        x = nx;
        y = ny;
      }
      cell.axons.push({ from, to: path.length, target });
    }
  });

  return {
    cells,
    count: path.length,
    lines: Float32Array.from(lines),
    path: Float32Array.from(path),
    weight: Uint8Array.from(weight),
    owner: Uint16Array.from(owner),
  };
}

function glowSprite(gold, light) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, light);
  gradient.addColorStop(0.18, `${gold}70`);
  gradient.addColorStop(1, `${gold}00`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

export function mountNeurons(host) {
  const canvas = document.createElement("canvas");
  canvas.className = "neurons";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => canvas.remove();

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const resting = document.createElement("canvas");
  const pointer = { x: 0, y: 0, inside: false, moved: false };
  let gold = "";
  let light = "";
  let glow;
  let ambience = null;
  let scale = 1;
  let width = 0;
  let height = 0;
  let net = growNetwork(1, 1);
  // State of every segment: excitation now, the level it is heading for, when
  // the next impulse arrives and how strong it is, until when it stays lit, and
  // the short flash of a passing impulse.
  let charge, goal, due, strength, until, flash, fired;
  let frame = 0;
  let last = 0;
  let nextFire = 0;
  let visible = true;

  function readLook() {
    const style = getComputedStyle(host);
    gold = style.getPropertyValue("--color-neuron").trim();
    light = style.getPropertyValue("--color-neuron-light").trim();
    glow = glowSprite(gold, light);
    ambience = createAmbience(style.getPropertyValue("--ambience").trim(), width, height);
    paintResting(Number(style.getPropertyValue("--neuron-rest")) || 0.1);
  }

  function trace(target, i) {
    const at = i * 4;
    target.moveTo(net.lines[at], net.lines[at + 1]);
    target.lineTo(net.lines[at + 2], net.lines[at + 3]);
  }

  /** The sleeping network never changes, so it is drawn once and copied. */
  function paintResting(alpha) {
    resting.width = canvas.width;
    resting.height = canvas.height;
    const paper = resting.getContext("2d");
    paper.setTransform(scale, 0, 0, scale, 0, 0);
    paper.strokeStyle = paper.fillStyle = gold;
    paper.globalAlpha = alpha;
    WIDTHS.forEach((size, weight) => {
      paper.lineWidth = size;
      paper.beginPath();
      for (let i = 0; i < net.count; i++) if (net.weight[i] === weight) trace(paper, i);
      paper.stroke();
    });
    paper.globalAlpha = Math.min(1, alpha * 3);
    for (const { x, y, size } of net.cells) {
      paper.beginPath();
      paper.arc(x, y, size, 0, Math.PI * 2);
      paper.fill();
    }
  }

  function schedule(i, at, power) {
    if (power < 0.04) return;
    if (due[i] !== Infinity && strength[i] >= power) return;
    due[i] = Math.min(due[i], at);
    strength[i] = power;
  }

  /** One nerve cell fires: along its dendrites, over its axons, into the next cells. */
  function fire(index, at, power, hops) {
    if (at - fired[index] < 520) return;
    fired[index] = at;
    const cell = net.cells[index];
    for (let i = cell.from; i < cell.to; i++) schedule(i, at + net.path[i] / SPEED, power);
    if (hops === 0) return;
    for (const { from, to, target } of cell.axons) {
      for (let i = from; i < to; i++) schedule(i, at + net.path[i] / SPEED, power);
      fire(target, at + net.path[to - 1] / SPEED, power * 0.62, hops - 1);
    }
  }

  /** The pointer excites everything around it, the nearest first. */
  function excite(now) {
    for (let i = 0; i < net.count; i++) {
      const dx = net.lines[i * 4] - pointer.x;
      const dy = net.lines[i * 4 + 1] - pointer.y;
      if (Math.abs(dx) > REACH || Math.abs(dy) > REACH) continue;
      const distance = Math.hypot(dx, dy);
      if (distance > REACH) continue;
      const near = 1 - distance / REACH;
      // Cells differ in how easily they respond, which keeps the edge organic.
      const power = near ** 0.8 * (0.62 + ((net.owner[i] * 37) % 11) / 26);
      if (reduce.matches) charge[i] = power;
      else schedule(i, now + distance / SPEED, power);
    }
    if (reduce.matches) return;
    net.cells.forEach(({ x, y }, index) => {
      const distance = Math.hypot(x - pointer.x, y - pointer.y);
      if (distance < REACH * 0.42) fire(index, now + distance / SPEED, 0.75, 1);
    });
  }

  function advance(now, elapsed) {
    const rise = 1 - Math.exp(-elapsed / RISE);
    const fade = Math.exp(-elapsed / FADE);
    const dim = Math.exp(-elapsed / 110);
    for (let i = 0; i < net.count; i++) {
      if (now >= due[i]) {
        // Only a branch that was asleep flashes: a lit one just stays lit.
        if (charge[i] < strength[i] * 0.6) flash[i] = strength[i];
        goal[i] = Math.max(charge[i], strength[i]);
        until[i] = now + HOLD + ((i * 53) % 340);
        due[i] = Infinity;
        strength[i] = 0;
      }
      if (now < until[i]) charge[i] += (goal[i] - charge[i]) * rise;
      else if (charge[i] > 0) charge[i] = charge[i] < 0.012 ? 0 : charge[i] * fade;
      flash[i] = flash[i] < 0.03 ? 0 : flash[i] * dim;
    }
  }

  function paint(now, elapsed) {
    ctx.clearRect(0, 0, width, height);
    if (ambience && !reduce.matches) ambience.draw(ctx, now, elapsed);
    if (resting.width > 0) ctx.drawImage(resting, 0, 0, width, height);

    // Strokes of one width and brightness go into one path: few draw calls.
    const groups = Array.from({ length: WIDTHS.length * LEVELS }, () => null);
    let impulses = null;
    for (let i = 0; i < net.count; i++) {
      if (charge[i] < 0.03) continue;
      const level = Math.min(LEVELS - 1, Math.floor(charge[i] * LEVELS));
      const group = net.weight[i] * LEVELS + level;
      trace((groups[group] ??= new Path2D()), i);
      if (flash[i] > 0.2) trace((impulses ??= new Path2D()), i);
    }
    ctx.strokeStyle = gold;
    groups.forEach((group, index) => {
      if (!group) return;
      ctx.globalAlpha = ((index % LEVELS) + 0.7) / LEVELS;
      ctx.lineWidth = WIDTHS[Math.floor(index / LEVELS)];
      ctx.stroke(group);
    });
    if (impulses) {
      ctx.strokeStyle = light;
      ctx.globalAlpha = 0.13;
      ctx.lineWidth = 3.2;
      ctx.stroke(impulses);
      ctx.globalAlpha = 0.75;
      ctx.lineWidth = 0.8;
      ctx.stroke(impulses);
    }
    ctx.fillStyle = light;
    for (const { x, y, size, from } of net.cells) {
      const power = charge[from];
      if (power < 0.03) continue;
      const radius = size * (4 + flash[from] * 7);
      ctx.globalAlpha = power * 0.75;
      ctx.drawImage(glow, x - radius, y - radius, radius * 2, radius * 2);
      ctx.globalAlpha = power;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (reduce.matches) {
      charge.fill(0);
      flash.fill(0);
      if (pointer.inside) excite(now);
      paint(now, 0);
      return;
    }
    frame = requestAnimationFrame(loop);
    const elapsed = now - last;
    // Screens above 60 Hz do not need more work than this.
    if (elapsed < FRAME - 2) return;
    last = now;
    const step = Math.min(elapsed, 60);
    if (pointer.moved) {
      pointer.moved = false;
      excite(now);
    }
    if (now > nextFire) {
      nextFire = now + 900 + Math.random() * 1100;
      fire(Math.floor(Math.random() * net.cells.length), now, 0.6, 1);
    }
    advance(now, step);
    paint(now, step);
  }

  function wake() {
    if (frame === 0) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  }

  function move(event) {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.inside = pointer.moved = true;
    wake();
  }

  function leave() {
    pointer.inside = false;
    wake();
  }

  function press(event) {
    move(event);
    if (reduce.matches) return;
    const now = performance.now();
    const nearest = net.cells
      .map(({ x, y }, index) => ({ index, distance: Math.hypot(x - pointer.x, y - pointer.y) }))
      .sort((a, b) => a.distance - b.distance);
    for (const { index, distance } of nearest.slice(0, 3)) {
      fired[index] = -Infinity;
      fire(index, now + distance / SPEED, 1, 3);
    }
  }

  const resize = new ResizeObserver(() => {
    scale = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    net = growNetwork(width, height);
    [charge, goal, strength, flash] = Array.from({ length: 4 }, () => new Float32Array(net.count));
    due = new Float64Array(net.count).fill(Infinity);
    until = new Float64Array(net.count);
    fired = new Float64Array(net.cells.length).fill(-Infinity);
    readLook();
    paint(performance.now(), 0);
    wake();
  });
  const look = new MutationObserver(() => {
    readLook();
    wake();
  });
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });

  resize.observe(canvas);
  watch.observe(canvas);
  look.observe(document.documentElement, { attributeFilter: ["data-style"] });
  host.addEventListener("pointermove", move, { passive: true });
  host.addEventListener("pointerdown", press, { passive: true });
  host.addEventListener("pointerleave", leave);
  document.addEventListener("visibilitychange", wake);
  reduce.addEventListener("change", wake);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    watch.disconnect();
    look.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerdown", press);
    host.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", wake);
    reduce.removeEventListener("change", wake);
    canvas.remove();
  };
}
