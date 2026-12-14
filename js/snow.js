/* Снегопад на canvas. Отключается при prefers-reduced-motion, на слабых экранах снежинок меньше */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.getElementById('snow'), x = c.getContext('2d'), W, H, F = [];
  var dpr = Math.min(devicePixelRatio || 1, 2);
  function resize() {
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize(); addEventListener('resize', resize);
  var n = innerWidth < 600 ? 45 : 90;
  for (var i = 0; i < n; i++) F.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 3, v: .4 + Math.random() * 1.2, p: Math.random() * 6 });
  (function loop() {
    if (!document.hidden) {
      x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath();
      F.forEach(function (f) {
        f.y += f.v; f.p += .012; f.x += Math.sin(f.p) * .5;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        x.moveTo(f.x + f.r, f.y); x.arc(f.x, f.y, f.r, 0, 6.283);
      });
      x.fill();
    }
    requestAnimationFrame(loop);
  })();
})();
