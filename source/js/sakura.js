(() => {
  'use strict';

  // Only decorate the homepage (including its pagination pages).
  if (!document.querySelector('#page-header.full_page')) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'sakura-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.setAttribute('role', 'presentation');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    canvas.remove();
    return;
  }

  const TAU = Math.PI * 2;
  const colors = ['#ffdbea', '#ffc8dd', '#ffb6d1', '#ffd0e2', '#f8a9c6', '#ffe6f0'];
  const petals = [];
  let width = 0;
  let height = 0;
  let rafId = 0;
  let lastTime = 0;
  let resizeId = 0;
  let running = false;

  const rand = (min, max) => Math.random() * (max - min) + min;

  function createPetal(initial) {
    const depth = rand(0.55, 1);
    const blossom = Math.random() < 0.1;

    return {
      x: rand(-width * 0.12, width * 1.12),
      y: initial ? rand(-height * 0.12, height) : rand(-40, -12),
      size: blossom ? rand(8, 11) : rand(5, 10),
      blossom,
      depth,
      vy: rand(25, 48) * depth,
      drift: rand(-7, 18) * depth,
      swayAmp: rand(9, 22) * depth,
      swayPhase: rand(0, TAU),
      swaySpeed: rand(0.0007, 0.0014),
      rotation: rand(0, TAU),
      rotationSpeed: rand(-0.7, 0.7) * depth,
      flipPhase: rand(0, TAU),
      flipSpeed: rand(0.001, 0.0021),
      alpha: rand(0.62, 0.92),
      color: colors[(Math.random() * colors.length) | 0],
    };
  }

  function drawPetal(size) {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.92);
    ctx.bezierCurveTo(-size * 0.85, size * 0.32, -size * 0.9, -size * 0.5, -size * 0.28, -size * 0.96);
    ctx.quadraticCurveTo(-size * 0.05, -size * 0.67, 0, -size * 0.72);
    ctx.quadraticCurveTo(size * 0.05, -size * 0.67, size * 0.28, -size * 0.96);
    ctx.bezierCurveTo(size * 0.9, -size * 0.5, size * 0.85, size * 0.32, 0, size * 0.92);
    ctx.closePath();
    ctx.fill();
  }

  function drawBlossom(size) {
    for (let i = 0; i < 5; i += 1) {
      ctx.save();
      ctx.rotate((TAU / 5) * i);
      ctx.translate(0, -size * 0.36);
      drawPetal(size * 0.56);
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(255, 228, 164, 0.94)';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.18, 0, TAU);
    ctx.fill();
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep the effect light on phones and high-density displays.
    const target = Math.max(9, Math.min(36, Math.round((width * height) / 54000)));
    while (petals.length < target) petals.push(createPetal(true));
    if (petals.length > target) petals.length = target;

    for (const petal of petals) {
      if (petal.x > width + 40) petal.x = rand(-40, width);
      if (petal.y > height + 40) petal.y = rand(-height * 0.12, height * 0.25);
    }

    if (!running) draw(performance.now(), 0);
  }

  function draw(now, delta) {
    const seconds = delta / 1000;
    const wind = Math.sin(now * 0.00018) * 11 + Math.sin(now * 0.00047 + 1.3) * 4;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';

    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = 1;

    for (const petal of petals) {
      if (seconds > 0) {
        petal.x += (petal.drift + wind * petal.depth) * seconds;
        petal.y += petal.vy * seconds;
        petal.rotation += petal.rotationSpeed * seconds;
      }

      if (petal.y > height + petal.size * 2) {
        petal.x = rand(-width * 0.12, width * 1.12);
        petal.y = -rand(10, 38);
        petal.rotation = rand(0, TAU);
        petal.flipPhase = rand(0, TAU);
      } else if (petal.x > width + 40) {
        petal.x = -40;
      } else if (petal.x < -40) {
        petal.x = width + 40;
      }

      const sway = Math.sin(now * petal.swaySpeed + petal.swayPhase) * petal.swayAmp;
      const flip = Math.abs(Math.cos(petal.flipPhase + now * petal.flipSpeed));

      ctx.save();
      ctx.translate(petal.x + sway, petal.y);
      ctx.rotate(petal.rotation);
      ctx.scale(0.35 + 0.65 * flip, 1);
      ctx.globalAlpha = petal.alpha * (dark ? 0.94 : 0.88);
      ctx.fillStyle = petal.color;

      if (petal.blossom) drawBlossom(petal.size);
      else drawPetal(petal.size);

      ctx.restore();
    }
  }

  function frame(now) {
    if (!running) return;
    if (!lastTime) lastTime = now;

    const delta = Math.min(now - lastTime, 48);
    lastTime = now;
    draw(now, delta);
    rafId = window.requestAnimationFrame(frame);
  }

  function start() {
    if (running || document.hidden) return;
    running = true;
    lastTime = 0;
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    if (!running) return;
    running = false;
    window.cancelAnimationFrame(rafId);
  }

  function onResize() {
    window.cancelAnimationFrame(resizeId);
    resizeId = window.requestAnimationFrame(resize);
  }

  function onVisibilityChange() {
    if (document.hidden) stop();
    else start();
  }

  function onMotionChange(event) {
    if (event.matches) {
      stop();
      canvas.style.display = 'none';
    } else {
      canvas.style.display = 'block';
      resize();
      start();
    }
  }

  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && !document.hidden) start();
  });
  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', onMotionChange);
  }

  resize();
  start();
})();
