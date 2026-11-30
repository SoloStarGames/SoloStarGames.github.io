// Soft twinkling star field behind the page.
(function () {
  document.getElementById("year").textContent = new Date().getFullYear();

  var canvas = document.getElementById("sky");
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stars = [];
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    var count = Math.round((innerWidth * innerHeight) / 9000);
    stars = [];
    for (var i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: (Math.random() * 1.2 + 0.3) * dpr,
        base: Math.random() * 0.5 + 0.15,
        speed: Math.random() * 0.002 + 0.0005,
        phase: Math.random() * Math.PI * 2
      });
    }
    draw(0);
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var a = reduce ? s.base : s.base + Math.sin(t * s.speed + s.phase) * 0.25;
      ctx.globalAlpha = Math.max(0.05, a);
      ctx.fillStyle = "#E8F1FF";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop(t) {
    draw(t);
    requestAnimationFrame(loop);
  }

  addEventListener("resize", resize);
  resize();
  if (!reduce) requestAnimationFrame(loop);
})();
