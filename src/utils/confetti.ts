export function launchCelebrationConfetti(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '60';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  const palette = ['#E65336', '#F497AC', '#F8C65B', '#8CC5E3', '#F9C5D1', '#EF7A54'];
  const pieces = Array.from({ length: 90 }, () => ({
    x: width * (0.18 + Math.random() * 0.64),
    y: height * (0.14 + Math.random() * 0.22),
    vx: (Math.random() - 0.5) * 11,
    vy: -4 - Math.random() * 9,
    size: 5 + Math.random() * 6,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.22,
    color: palette[Math.floor(Math.random() * palette.length)],
    opacity: 1,
  }));

  const start = performance.now();
  const duration = 2400;

  const frame = (now: number) => {
    const elapsed = now - start;
    ctx.clearRect(0, 0, width, height);

    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.vx *= 0.99;
      p.rotation += p.rotationSpeed;
      if (elapsed > 1500) {
        p.opacity = Math.max(0, 1 - (elapsed - 1500) / 900);
      }

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      ctx.restore();
    }

    if (elapsed < duration) {
      window.requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  };

  window.requestAnimationFrame(frame);
}
