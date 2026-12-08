(function() {
  var canvas = document.getElementById('bioCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx = canvas.getContext('2d');
  var w, h, particles = [];
  var mouse = { x: -999, y: -999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', function(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  resize();

  var count = Math.min(55, Math.floor((w * h) / 22000));
  for (var i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2.2 + 1.2,
      isGold: i % 4 === 0
    });
  }

  function step() {
    ctx.clearRect(0, 0, w, h);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isGold ? 'rgba(251, 191, 36, 0.7)' : 'rgba(52, 211, 153, 0.65)';
      ctx.fill();

      for (var j = i + 1; j < particles.length; j++) {
        var p2 = particles[j];
        var dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = 'rgba(52, 211, 153,' + (0.16 * (1 - dist / 130)) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      var mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (mDist < 160) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = 'rgba(251, 191, 36,' + (0.28 * (1 - mDist / 160)) + ')';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    requestAnimationFrame(step);
  }
  step();
})();
