/**
 * Golden neural network drawn on a canvas, the same in every look of the portal. Neurons drift, fire signals along
 * their links, lean towards the pointer and answer a click or a tap.
 *
 * With reduced motion nothing moves by itself: the network is a still picture
 * that only lights up around the pointer.
 *
 * The shade of gold comes from the `--color-neuron` tokens and `--rain: 1` adds
 * rain behind the network; both are read again when the look changes.
 */
const REACH = 230;
const FRAME = 1000 / 60;

/** Position of every neuron as a fraction of the canvas: even, but not a grid. */
export function scatter(count) {
  return Array.from({ length: count }, (_, i) => ({
    x: (0.5 + i * 0.7548776662) % 1,
    y: (0.5 + i * 0.5698402909) % 1,
    phase: (i * 2.399963) % (Math.PI * 2),
    size: i % 9 === 0 ? 3.4 : i % 3 === 0 ? 2.2 : 1.5,
  }));
}

/** Fewer neurons on a phone, more on a wide screen, never enough to slow it down. */
export function neuronCount(width, height) {
  return Math.round(Math.min(120, Math.max(38, (width * height) / 10500)));
}

function glowSprite(gold, light) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, light);
  gradient.addColorStop(0.2, `${gold}80`);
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

  let gold = "";
  let light = "";
  let glow;
  let rain = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, power: 0, inside: false };
  let width = 0;
  let height = 0;
  let neurons = [];
  let points = [];
  let links = [];
  let signals = [];
  let frame = 0;
  let last = 0;
  let nextSignal = 0;
  let visible = true;

  function readLook() {
    const style = getComputedStyle(host);
    gold = style.getPropertyValue("--color-neuron").trim();
    light = style.getPropertyValue("--color-neuron-light").trim();
    glow = glowSprite(gold, light);
    const drops = style.getPropertyValue("--rain").trim() === "1" ? Math.min(260, Math.round(width / 5)) : 0;
    rain = scatter(drops).map(({ x, y, phase }) => ({ x, y, speed: 0.75 + phase / 9 }));
  }

  /** Falls with the clock; under reduced motion only the rain in the picture is left. */
  function paintRain(now) {
    if (rain.length === 0 || reduce.matches) return;
    ctx.strokeStyle = "#dfe7ea";
    ctx.lineWidth = 1;
    for (const { x, y, speed } of rain) {
      const length = 16 + speed * 14;
      const top = ((y * height + now * speed * 0.62) % (height + length)) - length;
      ctx.globalAlpha = 0.1 + speed * 0.11;
      ctx.beginPath();
      ctx.moveTo(x * width, top);
      ctx.lineTo(x * width - length * 0.12, top + length);
      ctx.stroke();
    }
  }

  function place(now) {
    const time = reduce.matches ? 0 : now / 1000;
    points = neurons.map(({ x, y, phase }) => {
      let px = x * width + Math.sin(time * 0.32 + phase) * 20;
      let py = y * height + Math.cos(time * 0.27 + phase * 1.7) * 20;
      let near = 0;
      if (pointer.power > 0.01) {
        const dx = pointer.x - px;
        const dy = pointer.y - py;
        const distance = Math.hypot(dx, dy);
        if (distance < REACH) {
          near = (1 - distance / REACH) * pointer.power;
          if (!reduce.matches) {
            px += dx * near * 0.28;
            py += dy * near * 0.28;
          }
        }
      }
      return { x: px, y: py, near };
    });
  }

  function connect() {
    const limit = Math.min(190, Math.max(105, Math.sqrt(width * height) * 0.16));
    links = [];
    for (let a = 1; a < points.length; a++) {
      for (let b = 0; b < a; b++) {
        const distance = Math.hypot(points[a].x - points[b].x, points[a].y - points[b].y);
        if (distance < limit) links.push({ a, b, strength: 1 - distance / limit });
      }
    }
  }

  function neighbours(index) {
    return links.flatMap(({ a, b }) => (a === index ? [b] : b === index ? [a] : []));
  }

  function fire(from, hops, all = false) {
    const targets = neighbours(from);
    if (targets.length === 0) return;
    const chosen = all ? targets : [targets[Math.floor(Math.random() * targets.length)]];
    for (const to of chosen) if (signals.length < 70) signals.push({ from, to, t: 0, hops });
  }

  function dot(x, y, radius, alpha) {
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(glow, x - radius, y - radius, radius * 2, radius * 2);
  }

  function paint(now) {
    ctx.clearRect(0, 0, width, height);
    paintRain(now);
    for (const { a, b, strength } of links) {
      const near = Math.max(points[a].near, points[b].near);
      ctx.globalAlpha = Math.min(1, strength * 0.62 + near * 0.6);
      ctx.strokeStyle = near > 0.3 ? light : gold;
      ctx.lineWidth = 0.9 + near * 1.3;
      ctx.beginPath();
      ctx.moveTo(points[a].x, points[a].y);
      ctx.lineTo(points[b].x, points[b].y);
      ctx.stroke();
    }
    if (pointer.power > 0.01) {
      ctx.strokeStyle = light;
      ctx.lineWidth = 1;
      for (const { x, y, near } of points) {
        if (near < 0.12) continue;
        ctx.globalAlpha = near * 0.75;
        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      dot(pointer.x, pointer.y, 34, pointer.power * 0.55);
    }
    points.forEach(({ x, y, near }, i) => {
      const beat = reduce.matches ? 0.5 : 0.5 + 0.5 * Math.sin(now / 900 + neurons[i].phase);
      const size = neurons[i].size;
      dot(x, y, size * (4 + near * 4), 0.4 + beat * 0.3 + near * 0.5);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = near > 0.3 ? light : gold;
      ctx.beginPath();
      ctx.arc(x, y, size * (0.8 + near * 0.6), 0, Math.PI * 2);
      ctx.fill();
    });
    for (const { from, to, t } of signals) {
      const x = points[from].x + (points[to].x - points[from].x) * t;
      const y = points[from].y + (points[to].y - points[from].y) * t;
      dot(x, y, 11, 1);
    }
    ctx.globalAlpha = 1;
  }

  function advance(elapsed, now) {
    const arrived = [];
    signals = signals.filter((signal) => {
      signal.t += elapsed / 620;
      if (signal.t < 1) return true;
      arrived.push(signal);
      return false;
    });
    for (const { to, hops } of arrived) if (hops > 0) fire(to, hops - 1);
    if (now > nextSignal && points.length > 0) {
      nextSignal = now + 260;
      fire(Math.floor(Math.random() * points.length), 3);
    }
  }

  function render(now) {
    place(now);
    connect();
    paint(now);
  }

  function loop(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (reduce.matches) {
      pointer.power = pointer.inside ? 1 : 0;
      signals = [];
      render(now);
      return;
    }
    frame = requestAnimationFrame(loop);
    const elapsed = now - last;
    // Screens above 60 Hz do not need more work than this.
    if (elapsed < FRAME - 2) return;
    last = now;
    const step = Math.min(elapsed, 60);
    pointer.power += ((pointer.inside ? 1 : 0) - pointer.power) * Math.min(1, step / 180);
    advance(step, now);
    render(now);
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
    pointer.inside = true;
    wake();
  }

  function leave() {
    pointer.inside = false;
    wake();
  }

  function press(event) {
    move(event);
    if (reduce.matches || points.length === 0) return;
    const nearest = points
      .map(({ x, y }, index) => ({ index, distance: Math.hypot(x - pointer.x, y - pointer.y) }))
      .sort((a, b) => a.distance - b.distance);
    for (const { index } of nearest.slice(0, 4)) fire(index, 4, true);
  }

  const resize = new ResizeObserver(() => {
    const scale = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    neurons = scatter(neuronCount(width, height));
    signals = [];
    readLook();
    render(performance.now());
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
