/**
 * What moves in the air of each look: sparks of a forge (cinema), birds flying
 * in a V (heaven), rain (limbo). One canvas behind the content, shared by the
 * HAURATRONS portal and MIDNIGHT PROTOCOL. The `--ambience` token names the
 * scene. With reduced motion nothing is drawn.
 */

const between = (low, high) => low + Math.random() * (high - low);

/** A round soft spot of one colour, drawn once and then only copied. */
function spot(color, stops) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, alpha] of stops) gradient.addColorStop(at, `rgba(${color},${alpha})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

/* ---- Cinema: sparks ---- */

/** Colour of a spark as it cools down, from white hot to a dying ember. */
const HEAT = ["255,246,222", "255,214,132", "255,164,66", "244,98,34", "178,40,20"];

function createSparks(width, height) {
  const limit = Math.round(Math.min(210, Math.max(55, width / 7)));
  const sparks = [];
  let sprites = null;
  let nextCrack = 0;

  /** Text stands on the left of a wide window, so most of the fire is on the right. */
  const place = () => (width > 760 ? Math.random() ** 0.6 : Math.random()) * width;

  function launch(x, y, force) {
    // Seen from close by: a few large, blurred embers give the picture depth.
    const close = Math.random() < 0.06;
    sparks.push({
      x,
      y,
      close,
      vx: between(-30, 30) * force,
      vy: -between(90, 250) * force,
      size: close ? between(2.4, 3.6) : 0.6 + Math.random() ** 3 * 1.5,
      lift: between(70, 150),
      age: 0,
      life: 1500 + Math.random() ** 1.6 * 6500,
      phase: between(0, 6.3),
    });
  }

  // The fire already burns when the page opens.
  for (let i = 0; i < limit * 0.7; i++) {
    launch(place(), height * between(0.25, 1), 0.8);
    sparks[i].age = sparks[i].life * between(0, 0.7);
  }

  return {
    draw(ctx, now, elapsed) {
      sprites ??= {
        embers: HEAT.map((color) => spot(color, [[0, 1], [0.15, 0.9], [0.32, 0.2], [1, 0]])),
        blur: spot(HEAT[2], [[0, 0.55], [0.45, 0.32], [1, 0]]),
        fire: spot("255,96,30", [[0, 0.5], [0.4, 0.2], [1, 0]]),
      };
      const step = elapsed / 1000;
      const wind = Math.sin(now / 5200) * 26 + Math.sin(now / 1900) * 9;

      ctx.globalCompositeOperation = "lighter";
      // The unseen fire under the edge lights the air above it and flickers.
      const flame = 0.3 + 0.05 * Math.sin(now / 310) + 0.04 * Math.sin(now / 97);
      ctx.globalAlpha = flame;
      ctx.drawImage(sprites.fire, width * 0.18, height - height * 0.2, width * 0.95, height * 0.4);

      if (sparks.length < limit && Math.random() < elapsed / 20) launch(place(), height + 6, 1);
      if (now > nextCrack) {
        // A log cracks: a handful of sparks from one place.
        if (nextCrack > 0 && sparks.length < limit * 1.3) {
          const x = place();
          for (let i = 0; i < 24; i++) launch(x + between(-8, 8), height + 4, between(1.1, 2));
        }
        nextCrack = now + between(1600, 4600);
      }

      ctx.lineCap = "round";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        spark.age += elapsed;
        const part = spark.age / spark.life;
        if (part >= 1 || spark.y < -20) {
          sparks.splice(i, 1);
          continue;
        }
        // Hot air carries them up and swirls them from side to side.
        spark.vx += (Math.sin(now / 460 + spark.phase + spark.y / 64) * 130 + wind) * step;
        spark.vx *= 1 - Math.min(0.9, 1.1 * step);
        spark.vy += (-spark.lift - spark.vy) * 0.6 * step;
        spark.x += spark.vx * step;
        spark.y += spark.vy * step;
        const flicker = 0.78 + 0.22 * Math.sin(now / 47 + spark.phase * 9);
        const alpha = Math.min(1, (1 - part) * 1.6) * Math.min(1, spark.age / 120) * flicker;
        if (spark.close) {
          const radius = spark.size * 5;
          ctx.globalAlpha = alpha * 0.5;
          ctx.drawImage(sprites.blur, spark.x - radius, spark.y - radius, radius * 2, radius * 2);
          continue;
        }
        const heat = Math.min(HEAT.length - 1, Math.floor(part ** 0.7 * HEAT.length));
        // A fast spark draws a thin trail, a slow one is only a glowing dot.
        const tail = 0.018 + Math.hypot(spark.vx, spark.vy) / 5200;
        ctx.globalAlpha = alpha * 0.5;
        ctx.strokeStyle = `rgb(${HEAT[heat]})`;
        ctx.lineWidth = spark.size * 0.6;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(spark.x - spark.vx * tail, spark.y - spark.vy * tail);
        ctx.stroke();
        const radius = spark.size * 4.8;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites.embers[heat], spark.x - radius, spark.y - radius, radius * 2, radius * 2);
      }
      ctx.lineCap = "butt";
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

/* ---- Heaven: birds ---- */

export function formation(count) {
  return Array.from({ length: count }, (_, i) => {
    const row = Math.ceil(i / 2);
    return { back: row, side: i === 0 ? 0 : i % 2 === 1 ? -row : row };
  });
}

/** One wing, from the shoulder over the wrist to the tip. `lift` is 1 up and -1 down. */
function wing(ctx, lift, lag, length) {
  const wristY = -lift * 0.6 * length;
  const tipY = -lag * 1.2 * length;
  ctx.moveTo(0.26, -0.03);
  ctx.quadraticCurveTo(0.2, wristY * 1.12 - 0.04, -0.42, tipY);
  ctx.quadraticCurveTo(-0.16, wristY * 0.72, -0.3, 0.02);
  ctx.closePath();
}

/** A goose from the side: long neck, slim body, the far wing paler than the near one. */
function drawBird(ctx, x, y, size, direction, beat, effort, alpha) {
  const lift = 0.16 + Math.sin(beat) * 0.84 * effort;
  const lag = 0.2 + Math.sin(beat - 0.65) * 0.8 * effort;
  ctx.save();
  // The body sinks a little on every upstroke.
  ctx.translate(x, y + lift * size * 0.1);
  ctx.scale(size * direction, size);
  ctx.globalAlpha = alpha * 0.62;
  ctx.beginPath();
  ctx.translate(0.12, -0.03);
  wing(ctx, lift, lag, 0.86);
  ctx.fill();
  ctx.translate(-0.12, 0.03);
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  // Tail, belly, breast, neck, head and back again along the back.
  ctx.moveTo(-0.74, -0.03);
  ctx.quadraticCurveTo(-0.3, 0.17, 0.2, 0.1);
  ctx.quadraticCurveTo(0.46, 0.04, 0.74, -0.03);
  ctx.quadraticCurveTo(0.92, -0.06, 0.98, -0.07);
  ctx.quadraticCurveTo(0.88, -0.15, 0.76, -0.11);
  ctx.quadraticCurveTo(0.5, -0.07, 0.28, -0.09);
  ctx.quadraticCurveTo(-0.2, -0.13, -0.74, -0.03);
  ctx.fill();
  ctx.beginPath();
  wing(ctx, lift, lag, 1);
  ctx.fill();
  ctx.restore();
}

function createBirds(width, height) {
  const phone = width < 700;
  const scale = phone ? 0.72 : 1;
  const flocks = [
    // Near, then far: smaller, slower and paler, as the air between fades them.
    { count: 13, size: 15, speed: 50, color: "#1f3a57", alpha: 0.85, band: [0.145, 0.2], start: 0.7 },
    { count: 9, size: 7.5, speed: 25, color: "#4d6f90", alpha: 0.6, band: [0.05, 0.24], start: 0.36 },
  ];

  function depart(flock, progress) {
    flock.direction = flock.direction === 1 ? -1 : 1;
    flock.gone = progress * width;
    // High above the headings, or over the top of a phone's picture.
    flock.y = height * between(...flock.band) * (phone ? 0.75 : 1);
    flock.climb = between(-0.03, 0.05) * height;
    flock.turn = between(0, 6.3);
    flock.birds = formation(flock.count).map(({ back, side }) => ({
      back: back + between(-0.12, 0.12),
      side: side + between(-0.12, 0.12),
      beat: back * 0.6 + between(-0.35, 0.35),
      pace: between(0.96, 1.04),
      own: between(0, 6.3),
    }));
  }
  for (const flock of flocks) depart(flock, flock.start);

  return {
    draw(ctx, now, elapsed) {
      for (const flock of flocks) {
        const size = flock.size * scale;
        const gap = size * 2.15;
        flock.gone += (flock.speed * scale * elapsed) / 1000;
        // The extra way is the pause before the next flock.
        if (flock.gone > width + (flock.count / 2) * gap + 320) depart(flock, -0.04);
        const lead = flock.direction === 1 ? flock.gone : width - flock.gone;
        ctx.fillStyle = flock.color;
        for (const { back, side, beat, pace, own } of flock.birds) {
          const x = lead - flock.direction * (back * gap + Math.sin(now / 2600 + own) * size * 0.3);
          if (x < -size * 2 || x > width + size * 2) continue;
          // The line follows its leader through the air, like a ribbon.
          const wave = Math.sin(now / 3400 + flock.turn - back * 0.16) * size * 0.9;
          const y = flock.y - (flock.gone / width) * flock.climb + wave + side * size * 0.82 + Math.sin(now / 1300 + own) * size * 0.16;
          // They beat their wings for a while, then glide.
          const effort = 0.25 + 0.75 * Math.min(1, Math.max(0, Math.sin(now / 2900 - back * 0.3 + flock.turn) * 2.2 + 1.5));
          drawBird(ctx, x, y, size, flock.direction, (now / 118) * pace + beat, effort, flock.alpha);
        }
      }
    },
  };
}

/* ---- Limbo: rain ---- */

function createRain(width, height) {
  // Far, middle and near rain: longer, faster and brighter the closer it is.
  const layers = [
    { share: 0.5, length: 11, speed: 0.55, alpha: 0.14, line: 0.7 },
    { share: 0.35, length: 20, speed: 0.86, alpha: 0.2, line: 0.9 },
    { share: 0.15, length: 34, speed: 1.25, alpha: 0.27, line: 1.2 },
  ];
  const total = Math.min(340, Math.max(90, Math.round(width / 3.6)));
  for (const layer of layers) {
    layer.drops = Array.from({ length: Math.round(total * layer.share) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      ground: height * between(0.84, 1.02),
      pace: between(0.88, 1.14),
    }));
  }
  const fog = Array.from({ length: 4 }, (_, i) => ({ x: i / 4, y: between(0.55, 0.85), size: between(0.5, 0.8), pace: between(0.6, 1.2) }));
  const splashes = [];
  let mist = null;

  return {
    draw(ctx, now, elapsed) {
      mist ??= spot("205,216,220", [[0, 0.5], [0.5, 0.18], [1, 0]]);
      // Gusts lean the rain over and let it straighten up again.
      const wind = 0.13 + 0.07 * Math.sin(now / 4700) + 0.04 * Math.sin(now / 1700);

      ctx.globalAlpha = 0.16;
      for (const { x, y, size, pace } of fog) {
        const w = width * size;
        const left = ((x * width + now * 0.012 * pace) % (width + w)) - w;
        ctx.drawImage(mist, left, height * y - height * 0.18, w, height * 0.36);
      }

      ctx.strokeStyle = "#dfe8eb";
      layers.forEach(({ drops, length, speed, alpha, line }, depth) => {
        ctx.globalAlpha = alpha;
        ctx.lineWidth = line;
        ctx.beginPath();
        for (const drop of drops) {
          const fall = speed * drop.pace * elapsed;
          drop.y += fall;
          drop.x -= fall * wind;
          if (drop.y > drop.ground) {
            if (depth > 0 && splashes.length < 60) splashes.push({ x: drop.x, y: drop.ground, age: 0, size: 2 + depth * 2.2 });
            drop.y = -length - Math.random() * 60;
            // Wind carries drops to the left, so they also start beyond the right edge.
            drop.x = Math.random() * width * 1.2;
            drop.ground = height * between(0.84, 1.02);
          }
          const reach = length * drop.pace;
          ctx.moveTo(drop.x + reach * wind, drop.y - reach);
          ctx.lineTo(drop.x, drop.y);
        }
        ctx.stroke();
      });

      // Rings on the wet concrete and tiny drops jumping out of them.
      for (let i = splashes.length - 1; i >= 0; i--) {
        const splash = splashes[i];
        splash.age += elapsed / 380;
        if (splash.age >= 1) {
          splashes.splice(i, 1);
          continue;
        }
        const radius = splash.size * (0.4 + splash.age * 1.8);
        ctx.globalAlpha = (1 - splash.age) * 0.34;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(splash.x, splash.y, radius, radius * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (splash.age < 0.6) {
          const jump = Math.sin((splash.age / 0.6) * Math.PI) * splash.size * 1.5;
          ctx.fillStyle = "#dfe8eb";
          ctx.fillRect(splash.x - radius * 0.7, splash.y - jump, 1, 1);
          ctx.fillRect(splash.x + radius * 0.6, splash.y - jump * 0.8, 1, 1);
        }
      }
    },
  };
}

export function createScene(kind, width, height) {
  if (kind === "sparks") return createSparks(width, height);
  if (kind === "birds") return createBirds(width, height);
  if (kind === "rain") return createRain(width, height);
  return null;
}

export function mountAmbience(host, { isReduced, fps = 60, idle = 0 } = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = "ambience";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => canvas.remove();

  const system = matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = isReduced ?? (() => system.matches);
  let scene = null;
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let touched = performance.now();
  let presence = 1;
  let visible = true;

  function readLook() {
    scene = createScene(getComputedStyle(host).getPropertyValue("--ambience").trim(), width, height);
    ctx.clearRect(0, 0, width, height);
    wake();
  }

  function loop(now) {
    frame = 0;
    if (!visible || document.hidden || !scene) return;
    if (reduced()) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    const resting = idle > 0 && now - touched > idle;
    if (resting && presence <= 0) return;
    frame = requestAnimationFrame(loop);
    const elapsed = now - last;
    if (elapsed < 1000 / fps - 2) return;
    last = now;
    const step = Math.min(elapsed, 60);
    if (idle > 0) {
      presence = Math.min(1, Math.max(0, presence + (resting ? -step : step) / 1500));
      canvas.style.opacity = String(presence);
    }
    ctx.clearRect(0, 0, width, height);
    scene.draw(ctx, now, step);
    ctx.globalAlpha = 1;
  }

  function wake() {
    if (frame === 0) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  }

  function touch() {
    touched = performance.now();
    wake();
  }

  const resize = new ResizeObserver(() => {
    const scale = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    readLook();
  });
  const look = new MutationObserver(readLook);
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });

  resize.observe(canvas);
  watch.observe(canvas);
  look.observe(document.documentElement, { attributeFilter: ["data-style", "data-motion"] });
  document.addEventListener("visibilitychange", touch);
  system.addEventListener("change", wake);
  if (idle > 0) window.addEventListener("pointerdown", touch, { passive: true });

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    watch.disconnect();
    look.disconnect();
    document.removeEventListener("visibilitychange", touch);
    system.removeEventListener("change", wake);
    window.removeEventListener("pointerdown", touch);
    canvas.remove();
  };
}
