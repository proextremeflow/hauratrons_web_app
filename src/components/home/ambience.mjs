/**
 * What moves in the air of each look: sparks of a forge (cinema), birds flying
 * in a V (heaven), rain (limbo). Drawn behind the neural network, and only when
 * the visitor has not asked for reduced motion.
 */

/** Colour of a spark as it cools down, from white hot to a dying ember. */
const HEAT = ["255,244,214", "255,206,120", "255,150,58", "240,88,32", "176,38,20"];

/** A round ember: white in the middle, its own colour around, nothing at the edge. */
function emberSprite(color) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 32;
  const ctx = sprite.getContext("2d");
  const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  gradient.addColorStop(0, `rgba(${color},1)`);
  gradient.addColorStop(0.16, `rgba(${color},.85)`);
  gradient.addColorStop(0.34, `rgba(${color},.2)`);
  gradient.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 32, 32);
  return sprite;
}

function createSparks(width, height) {
  let embers = null;
  const limit = Math.round(Math.min(260, Math.max(60, width / 6)));
  const sparks = [];
  let nextBurst = 0;

  function launch(x, y, force) {
    if (sparks.length >= limit * 1.6) return;
    sparks.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 60 * force,
      vy: -(110 + Math.random() * 150) * force,
      size: 0.7 + Math.random() ** 3 * 1.7,
      age: 0,
      life: 1600 + Math.random() ** 1.6 * 6200,
      phase: Math.random() * 6.3,
    });
  }

  // The fire already burns when the page opens.
  for (let i = 0; i < limit * 0.7; i++) {
    launch(Math.random() * width, height * (0.25 + Math.random() * 0.75), 0.8);
    sparks[i].age = Math.random() * sparks[i].life * 0.7;
  }

  return {
    draw(ctx, now, elapsed) {
      if (sparks.length < limit && Math.random() < elapsed / 18) launch(Math.random() * width, height + 6, 1);
      if (now > nextBurst) {
        // A log cracks: a handful of sparks from one place.
        if (nextBurst > 0) {
          const x = Math.random() * width;
          for (let i = 0; i < 22; i++) launch(x + Math.random() * 14, height + 4, 1.7);
        }
        nextBurst = now + 1300 + Math.random() * 2600;
      }
      embers ??= HEAT.map(emberSprite);
      const step = elapsed / 1000;
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        spark.age += elapsed;
        const part = spark.age / spark.life;
        if (part >= 1 || spark.y < -20) {
          sparks.splice(i, 1);
          continue;
        }
        // Hot air carries them up and swings them from side to side.
        spark.vx += Math.sin(now / 420 + spark.phase + spark.y / 70) * 150 * step;
        spark.vx *= 1 - 0.9 * step;
        spark.vy += (-(95 + spark.phase * 9) - spark.vy) * 0.5 * step;
        spark.x += spark.vx * step;
        spark.y += spark.vy * step;
        const heat = Math.min(HEAT.length - 1, Math.floor(part ** 0.7 * HEAT.length));
        const flicker = 0.75 + 0.25 * Math.sin(now / 45 + spark.phase * 9);
        const alpha = Math.min(1, (1 - part) * 1.5) * flicker;
        // A fast spark draws a thin trail, a slow one is only a glowing dot.
        const tail = 0.02 + Math.hypot(spark.vx, spark.vy) / 5200;
        ctx.globalAlpha = alpha * 0.5;
        ctx.strokeStyle = `rgb(${HEAT[heat]})`;
        ctx.lineWidth = spark.size * 0.6;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(spark.x - spark.vx * tail, spark.y - spark.vy * tail);
        ctx.stroke();
        const radius = spark.size * 4.6;
        ctx.globalAlpha = alpha;
        ctx.drawImage(embers[heat], spark.x - radius, spark.y - radius, radius * 2, radius * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.lineCap = "butt";
    },
  };
}

export function formation(count) {
  return Array.from({ length: count }, (_, i) => {
    const row = Math.ceil(i / 2);
    return { back: row, side: i === 0 ? 0 : i % 2 === 1 ? -row : row };
  });
}

function drawBird(ctx, x, y, size, direction, flap) {
  const tip = -flap * size * 0.75;
  const bend = -size * 0.22 - flap * size * 0.3;
  ctx.beginPath();
  // Two slender wings that meet in the body; the far one is a little shorter.
  for (const [side, reach] of [[-1, 1], [1, 0.88]]) {
    const wing = side * size * reach;
    ctx.moveTo(x, y - size * 0.07);
    ctx.quadraticCurveTo(x + wing * 0.45, y + bend, x + wing - direction * size * 0.2, y + tip);
    ctx.quadraticCurveTo(x + wing * 0.45, y + bend + size * 0.2, x, y + size * 0.1);
  }
  ctx.ellipse(x + direction * size * 0.08, y + size * 0.02, size * 0.34, size * 0.09, direction * 0.08, 0, Math.PI * 2);
  ctx.fill();
}

function createBirds(width, height) {
  const flocks = [
    { count: 13, size: 15, speed: 52, alpha: 0.8, start: 0.74 },
    { count: 9, size: 7, speed: 28, alpha: 0.5, start: 0.3 },
  ];
  const small = width < 700 ? 0.72 : 1;

  function depart(flock, progress = 0) {
    flock.direction = flock.direction === 1 ? -1 : 1;
    flock.gone = progress * width;
    flock.y = height * (width < 700 ? 0.05 + Math.random() * 0.1 : 0.13 + Math.random() * 0.2);
    flock.birds = formation(flock.count).map(({ back, side }) => ({
      back: back + (Math.random() - 0.5) * 0.12,
      side: side + (Math.random() - 0.5) * 0.12,
      phase: Math.random() * 1.2 + back * 0.55,
    }));
  }
  for (const flock of flocks) depart(flock, flock.start);

  return {
    draw(ctx, now, elapsed) {
      ctx.fillStyle = "#24415f";
      for (const flock of flocks) {
        const size = flock.size * small;
        const length = (flock.count / 2) * size * 2.1;
        flock.gone += (flock.speed * small * elapsed) / 1000;
        // The extra way is the pause before the next flock.
        if (flock.gone > width + length + 260) depart(flock, -0.03);
        const lead = flock.direction === 1 ? flock.gone : width - flock.gone;
        const sway = Math.sin(now / 3100) * size * 0.8;
        ctx.globalAlpha = flock.alpha;
        for (const { back, side, phase } of flock.birds) {
          const x = lead - flock.direction * back * size * 2.1;
          if (x < -30 || x > width + 30) continue;
          const y = flock.y + sway + side * size * 0.85 - (flock.gone / width) * height * 0.05 + Math.sin(now / 900 + phase) * size * 0.18;
          // They beat their wings for a while, then glide.
          const effort = Math.min(1, Math.max(0, Math.sin(now / 2300 - back * 0.35) * 2 + 1.1));
          const flap = 0.3 + Math.sin(now / 125 + phase * 2) * 0.75 * effort;
          drawBird(ctx, x, y, size, flock.direction, flap);
        }
      }
      ctx.globalAlpha = 1;
    },
  };
}

function createRain(width, height) {
  const drops = Array.from({ length: Math.min(260, Math.round(width / 5)) }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.75 + Math.random() * 0.7,
  }));
  return {
    draw(ctx, now) {
      ctx.strokeStyle = "#dfe7ea";
      ctx.lineWidth = 1;
      for (const { x, y, speed } of drops) {
        const length = 16 + speed * 14;
        const top = ((y * height + now * speed * 0.62) % (height + length)) - length;
        ctx.globalAlpha = 0.1 + speed * 0.11;
        ctx.beginPath();
        ctx.moveTo(x * width, top);
        ctx.lineTo(x * width - length * 0.12, top + length);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}

export function createAmbience(kind, width, height) {
  if (kind === "sparks") return createSparks(width, height);
  if (kind === "birds") return createBirds(width, height);
  if (kind === "rain") return createRain(width, height);
  return null;
}
