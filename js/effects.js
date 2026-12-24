(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const scene = document.querySelector('.hero-emblem');
  const medal = scene.querySelector('.medallion');

  // Chaque profil superposé reprend le contour transparent du logo ou celui du cercle.
  function extrude(parent, className, count, depth) {
    const layers = document.createDocumentFragment();
    for (let i = 1; i <= count; i++) {
      const layer = document.createElement('span');
      layer.className = className;
      layer.style.setProperty('--layer', (depth * i / count).toFixed(2));
      layers.append(layer);
    }
    parent.prepend(layers);
  }
  extrude(medal, 'flute', 13, 4.8);
  extrude(medal.querySelector('.relief'), 'layer', 10, 2.6);

  let visible = false;
  let frame = 0;
  let pointer = null;
  let pitch = 10;
  let yaw = -17;
  let last = 0;

  function render(now) {
    const elapsed = Math.min(64, now - last);
    // Limite le travail lorsque l'emblème est au repos.
    if (elapsed >= (pointer ? 14 : 32)) {
      last = now;
      const blend = 1 - Math.exp(-elapsed / 180);
      const targetX = pointer ? 6 - pointer.y * 15 : 9 + Math.sin(now / 2600) * 4;
      const targetY = pointer ? -6 + pointer.x * 23 : -13 + Math.sin(now / 3300) * 8;
      pitch += (targetX - pitch) * blend;
      yaw += (targetY - yaw) * blend;
      medal.style.setProperty('--pitch', pitch.toFixed(2) + 'deg');
      medal.style.setProperty('--yaw', yaw.toFixed(2) + 'deg');
      medal.style.setProperty('--light', (50 + yaw * 1.5).toFixed(1) + '%');
    }
    frame = requestAnimationFrame(render);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !reducedMotion.matches) {
      frame = requestAnimationFrame(render);
    } else if (reducedMotion.matches) {
      medal.removeAttribute('style');
    }
  }

  scene.addEventListener('pointermove', event => {
    if (!finePointer.matches || reducedMotion.matches) return;
    const rect = scene.getBoundingClientRect();
    pointer = {
      x: 2 * (event.clientX - rect.left) / rect.width - 1,
      y: 2 * (event.clientY - rect.top) / rect.height - 1
    };
  });
  scene.addEventListener('pointerleave', () => { pointer = null; });
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }).observe(scene);

    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -12px 0px' });
    document.querySelectorAll('.reveal').forEach(item => reveal.observe(item));
  }
})();
