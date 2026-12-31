import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const PALETTES = [
  ['#ffd700', '#ffea80', '#fff7cc', '#ffb703'], // Royal Gold
  ['#ff5ea8', '#ff99cc', '#ffd166', '#ffffff'], // Rose Pink & Gold
  ['#66e3ff', '#4895ef', '#c4f1ff', '#ffd700'], // Sapphire Cyan & Gold
  ['#b76eff', '#d8b4fe', '#ffd700', '#f472b6'], // Dark Purple & Neon Violet
  ['#ff8c42', '#ffd166', '#fff1b8', '#ff4d6d'], // Champagne Amber
  ['#72efdd', '#80ffdb', '#ffe66d', '#ffffff'], // Aurora Mint
];

const CONFETTI_COLORS = [
  '#ffd700', '#ffea70', '#ff5ea8', '#a855f7',
  '#38bdf8', '#f97316', '#ffffff', '#f43f5e', '#4ade80',
];

const rand = (min, max) => Math.random() * (max - min) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const FireworksCanvas = forwardRef(function FireworksCanvas({ active = true, intense = false }, ref) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    rockets: [],
    sparks: [],
    stars: [],
    glitter: [],
    confetti: [],
    trail: [],
    mouse: { x: -999, y: -999, nx: 0, ny: 0 },
    width: 0,
    height: 0,
    nextLaunch: 0,
    flashAlpha: 0,
    flashColor: '#ffd700',
    active,
    intense,
  });

  useEffect(() => {
    stateRef.current.active = active;
    stateRef.current.intense = intense;
  }, [active, intense]);

  const spawnBurst = (x, y, options = {}) => {
    const s = stateRef.current;
    const palette = options.palette || pick(PALETTES);
    const styles = ['chrysanthemum', 'willow', 'ring', 'heart', 'double'];
    const style = options.style || pick(styles);
    const scale = options.scale || rand(0.9, 1.35);

    // Keep particle count smooth for 60fps
    if (s.sparks.length > 900) {
      s.sparks.splice(0, 180);
    }

    const pushSpark = (vx, vy, color, size, decay, gravity, twinkle = false, isWillow = false) => {
      s.sparks.push({
        x,
        y,
        px: x,
        py: y,
        vx,
        vy,
        color,
        size,
        alpha: 1,
        decay,
        gravity,
        drag: isWillow ? 0.968 : 0.955,
        twinkle,
        isWillow,
      });
    };

    if (style === 'heart') {
      const count = Math.round(52 * scale);
      const heartColor = pick(['#ff5ea8', '#ff4d6d', '#ffd700', '#ffb3d9']);
      for (let i = 0; i < count; i++) {
        const t = (Math.PI * 2 * i) / count;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const speed = 0.28 * scale;
        pushSpark(hx * speed + rand(-0.2, 0.2), hy * speed + rand(-0.2, 0.2), i % 4 === 0 ? '#fff5c2' : heartColor, rand(2.2, 3.6), rand(0.0085, 0.013), 0.032, true);
      }
      return;
    }

    if (style === 'ring' || style === 'double') {
      const count = Math.round(44 * scale);
      const ringColor = pick(palette);
      const baseSpeed = rand(4.5, 6.2) * scale;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        pushSpark(
          Math.cos(angle) * baseSpeed,
          Math.sin(angle) * baseSpeed,
          ringColor,
          rand(2.2, 3.3),
          rand(0.01, 0.016),
          0.035,
          true
        );
      }
      if (style === 'double') {
        const innerColor = pick(palette);
        const innerCount = Math.round(28 * scale);
        const innerSpeed = baseSpeed * 0.55;
        for (let i = 0; i < innerCount; i++) {
          const angle = (Math.PI * 2 * i) / innerCount;
          pushSpark(
            Math.cos(angle) * innerSpeed,
            Math.sin(angle) * innerSpeed,
            innerColor,
            rand(1.8, 2.8),
            rand(0.012, 0.018),
            0.03,
            true
          );
        }
      }
      return;
    }

    if (style === 'willow') {
      const count = Math.round(64 * scale);
      const willowPalette = ['#ffd700', '#ffea80', '#ffc43d', '#fff6cc'];
      for (let i = 0; i < count; i++) {
        const angle = rand(0, Math.PI * 2);
        const speed = rand(1.8, 6.8) * scale;
        pushSpark(
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          pick(willowPalette),
          rand(1.8, 2.9),
          rand(0.0055, 0.0095),
          0.068,
          true,
          true
        );
      }
      return;
    }

    // Chrysanthemum burst
    const count = Math.round(72 * scale);
    for (let i = 0; i < count; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(1.6, 7.2) * scale;
      pushSpark(
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        pick(palette),
        rand(1.8, 3.4),
        rand(0.009, 0.016),
        0.048,
        Math.random() < 0.35
      );
    }

    if (options.flash) {
      s.flashAlpha = Math.max(s.flashAlpha, 0.18);
      s.flashColor = palette[0];
    }
  };

  const launchRocket = (targetX, targetY, opts = {}) => {
    const s = stateRef.current;
    const startX = targetX !== undefined ? targetX + rand(-45, 45) : rand(s.width * 0.12, s.width * 0.88);
    const destY = targetY !== undefined ? targetY : rand(s.height * 0.12, s.height * 0.44);
    const destX = targetX !== undefined ? targetX : startX + rand(-70, 70);

    const dx = destX - startX;
    const dy = destY - s.height;
    const dist = Math.hypot(dx, dy);
    const speed = opts.fast ? rand(15, 19) : rand(11, 14.5);

    s.rockets.push({
      x: startX,
      y: s.height + 10,
      px: startX,
      py: s.height + 10,
      vx: (dx / dist) * speed,
      vy: (dy / dist) * speed,
      targetY: destY,
      color: pick(PALETTES)[0],
      palette: opts.palette,
      style: opts.style,
      scale: opts.scale,
      flash: opts.flash,
      trail: [],
    });
  };

  const spawnConfettiCannon = (side = 'left', count = 65) => {
    const s = stateRef.current;
    if (s.confetti.length > 360) {
      s.confetti.splice(0, count);
    }
    const originX = side === 'left' ? -10 : side === 'right' ? s.width + 10 : s.width * 0.5;
    const originY = side === 'top' ? -10 : s.height * rand(0.62, 0.85);

    for (let i = 0; i < count; i++) {
      let vx;
      let vy;
      if (side === 'left') {
        vx = rand(5, 16);
        vy = rand(-17, -6);
      } else if (side === 'right') {
        vx = rand(-16, -5);
        vy = rand(-17, -6);
      } else {
        vx = rand(-1.8, 1.8);
        vy = rand(1.5, 4.2);
      }
      s.confetti.push({
        x: side === 'top' ? rand(0, s.width) : originX,
        y: originY,
        w: rand(6, 12),
        h: rand(4, 8),
        vx,
        vy,
        rotation: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.22, 0.22),
        color: pick(CONFETTI_COLORS),
        tilt: rand(0, Math.PI * 2),
        tiltSpeed: rand(0.08, 0.2),
        alpha: 1,
        life: side === 'top' ? 999 : rand(140, 240),
        ambient: side === 'top',
      });
    }
  };

  useImperativeHandle(ref, () => ({
    launchFinale() {
      const s = stateRef.current;
      s.flashAlpha = 0.28;
      s.flashColor = '#ffd700';

      // Side confetti cannons!
      spawnConfettiCannon('left', 75);
      spawnConfettiCannon('right', 75);
      window.setTimeout(() => {
        spawnConfettiCannon('left', 50);
        spawnConfettiCannon('right', 50);
      }, 360);

      // Instant center-stage heart & golden willow explosions
      spawnBurst(s.width * 0.5, s.height * 0.3, { style: 'willow', scale: 1.55, flash: true });
      spawnBurst(s.width * 0.26, s.height * 0.36, { style: 'heart', scale: 1.25 });
      spawnBurst(s.width * 0.74, s.height * 0.36, { style: 'heart', scale: 1.25 });

      // Staggered barrage across the sky
      const waveOffsets = [120, 280, 440, 620, 820, 1040, 1260, 1520];
      waveOffsets.forEach((delay, idx) => {
        window.setTimeout(() => {
          const rx = s.width * rand(0.14, 0.86);
          const ry = s.height * rand(0.14, 0.44);
          spawnBurst(rx, ry, {
            scale: rand(1.15, 1.55),
            style: idx % 3 === 0 ? 'willow' : idx % 3 === 1 ? 'double' : 'chrysanthemum',
            flash: idx === 2 || idx === 6,
          });
        }, delay);
      });
    },

    launchAt(x, y) {
      launchRocket(x, y, { fast: true, scale: rand(1.05, 1.4), flash: true });
    },

    launchImmediateBurst(x, y, style = 'willow') {
      spawnBurst(x, y, { style, scale: 1.45, flash: true });
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const s = stateRef.current;

    const initAmbientParticles = () => {
      const starCount = Math.min(130, Math.floor((s.width * s.height) / 11000));
      s.stars = Array.from({ length: starCount }, () => ({
        x: rand(0, s.width),
        y: rand(0, s.height),
        r: rand(0.6, 2.2),
        baseAlpha: rand(0.25, 0.85),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.015, 0.045),
        depth: rand(0.3, 1.4),
        hue: Math.random() < 0.4 ? '#ffd700' : Math.random() < 0.7 ? '#e2e8f0' : '#c084fc',
      }));

      s.glitter = Array.from({ length: 58 }, () => ({
        x: rand(0, s.width),
        y: rand(0, s.height),
        size: rand(1.2, 3.2),
        vy: rand(0.55, 1.55),
        vx: rand(-0.35, 0.35),
        phase: rand(0, Math.PI * 2),
        alpha: rand(0.35, 0.95),
      }));

      s.confetti = Array.from({ length: 34 }, () => ({
        x: rand(0, s.width),
        y: rand(0, s.height),
        w: rand(5, 10),
        h: rand(3, 6),
        vx: rand(-0.8, 0.8),
        vy: rand(0.9, 2.3),
        rotation: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.08, 0.08),
        color: pick(CONFETTI_COLORS),
        tilt: rand(0, Math.PI * 2),
        tiltSpeed: rand(0.04, 0.12),
        alpha: rand(0.55, 0.9),
        life: 999,
        ambient: true,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.width = window.innerWidth;
      s.height = window.innerHeight;
      canvas.width = s.width * dpr;
      canvas.height = s.height * dpr;
      canvas.style.width = `${s.width}px`;
      canvas.style.height = `${s.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initAmbientParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      s.mouse.x = x;
      s.mouse.y = y;
      s.mouse.nx = (x / Math.max(1, s.width) - 0.5) * 2;
      s.mouse.ny = (y / Math.max(1, s.height) - 0.5) * 2;

      // Spawn golden particle trail
      for (let i = 0; i < 2; i++) {
        if (s.trail.length > 90) s.trail.shift();
        s.trail.push({
          x: x + rand(-4, 4),
          y: y + rand(-4, 4),
          vx: rand(-0.8, 0.8),
          vy: rand(-1.2, 0.6),
          size: rand(1.4, 3.4),
          alpha: 1,
          color: pick(['#ffd700', '#fff3b0', '#e879f9', '#7dd3fc']),
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId;
    let frameTime = performance.now();

    const render = (now) => {
      rafId = window.requestAnimationFrame(render);
      const dt = Math.min(2, (now - frameTime) / 16.67);
      frameTime = now;

      // Fade previous frame smoothly to transparent so the animated midnight gradient shines through
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, s.width, s.height);
      ctx.globalCompositeOperation = 'source-over';

      // Subtle celebration flash
      if (s.flashAlpha > 0.005) {
        const grad = ctx.createRadialGradient(
          s.width * 0.5, s.height * 0.35, 10,
          s.width * 0.5, s.height * 0.35, s.width * 0.7
        );
        grad.addColorStop(0, `rgba(255, 226, 120, ${s.flashAlpha})`);
        grad.addColorStop(1, 'rgba(255, 215, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, s.width, s.height);
        s.flashAlpha *= 0.9;
      }

      // Twinkling parallax stars
      const pxShift = -s.mouse.nx * 18;
      const pyShift = -s.mouse.ny * 12;
      for (let i = 0; i < s.stars.length; i++) {
        const st = s.stars[i];
        st.phase += st.speed * dt;
        const a = st.baseAlpha * (0.45 + 0.55 * Math.sin(st.phase));
        const drawX = (st.x + pxShift * st.depth + s.width) % s.width;
        const drawY = (st.y + pyShift * st.depth + s.height) % s.height;
        ctx.globalAlpha = a;
        ctx.fillStyle = st.hue;
        ctx.beginPath();
        ctx.arc(drawX, drawY, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Falling golden glitter from the top
      for (let i = 0; i < s.glitter.length; i++) {
        const g = s.glitter[i];
        g.phase += 0.06 * dt;
        g.x += (g.vx + Math.sin(g.phase) * 0.32) * dt;
        g.y += g.vy * dt;
        if (g.y > s.height + 10) {
          g.y = -10;
          g.x = rand(0, s.width);
        }
        if (g.x < -10) g.x = s.width + 10;
        if (g.x > s.width + 10) g.x = -10;

        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(g.phase * 1.4));
        ctx.save();
        ctx.globalAlpha = g.alpha * twinkle;
        ctx.fillStyle = '#ffe173';
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size * (0.65 + twinkle * 0.35), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Automatic continuous firework launching
      if (s.active && now > s.nextLaunch) {
        const count = s.intense ? (Math.random() < 0.55 ? 2 : 1) : (Math.random() < 0.25 ? 2 : 1);
        for (let i = 0; i < count; i++) {
          launchRocket();
        }
        s.nextLaunch = now + (s.intense ? rand(480, 980) : rand(1400, 2600));
      }

      // Additive glow for rockets, sparks & cursor trail
      ctx.globalCompositeOperation = 'lighter';

      // Rockets
      for (let i = s.rockets.length - 1; i >= 0; i--) {
        const r = s.rockets[i];
        r.px = r.x;
        r.py = r.y;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 0.045 * dt;

        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          spawnBurst(r.x, r.y, {
            palette: r.palette,
            style: r.style,
            scale: r.scale,
            flash: r.flash,
          });
          s.rockets.splice(i, 1);
        }
      }

      // Explosion sparks
      for (let i = s.sparks.length - 1; i >= 0; i--) {
        const sp = s.sparks[i];
        sp.px = sp.x;
        sp.py = sp.y;
        sp.vx *= Math.pow(sp.drag, dt);
        sp.vy *= Math.pow(sp.drag, dt);
        sp.vy += sp.gravity * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.alpha -= sp.decay * dt;

        if (sp.alpha <= 0.015) {
          s.sparks.splice(i, 1);
          continue;
        }

        const flicker = sp.twinkle && Math.random() < 0.25 ? 0.35 : 1;
        ctx.globalAlpha = Math.max(0, sp.alpha * flicker);
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = sp.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sp.px, sp.py);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();

        if (sp.size > 2.2) {
          ctx.fillStyle = '#fff9d6';
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Mouse golden particle trail
      for (let i = s.trail.length - 1; i >= 0; i--) {
        const t = s.trail[i];
        t.x += t.vx * dt;
        t.y += t.vy * dt;
        t.alpha -= 0.032 * dt;
        t.size *= 0.975;
        if (t.alpha <= 0.02) {
          s.trail.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = t.alpha;
        ctx.fillStyle = t.color;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Confetti (normal blending)
      ctx.globalCompositeOperation = 'source-over';
      for (let i = s.confetti.length - 1; i >= 0; i--) {
        const c = s.confetti[i];
        if (!c.ambient) {
          c.vy += 0.28 * dt;
          c.vx *= Math.pow(0.985, dt);
          c.life -= dt;
          if (c.life < 45) c.alpha = Math.max(0, c.life / 45);
        } else {
          c.vx = Math.sin(c.tilt * 0.6) * 0.65;
        }
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.rotation += c.rotSpeed * dt;
        c.tilt += c.tiltSpeed * dt;

        if (c.ambient && c.y > s.height + 20) {
          c.y = -15;
          c.x = rand(0, s.width);
          c.alpha = rand(0.55, 0.9);
        } else if (!c.ambient && (c.y > s.height + 40 || c.life <= 0)) {
          s.confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = c.alpha;
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.scale(1, Math.cos(c.tilt));
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      ctx.globalAlpha = 1;
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fireworks-canvas"
      aria-hidden="true"
    />
  );
});

export default FireworksCanvas;
