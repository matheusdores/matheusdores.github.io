(function () {
  var cv = document.getElementById('rede');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w = 0, h = 0, nos = [], pacotes = [], rodando = false, visivel = true, DIST = 150;

  function medir() {
    var r = cv.parentElement.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(18, Math.min(60, Math.round(w * h / 22000)));
    nos = [];
    for (var i = 0; i < n; i++) nos.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 });
  }

  function arestas() {
    var a = [];
    for (var i = 0; i < nos.length; i++) for (var j = i + 1; j < nos.length; j++) {
      var dx = nos[i].x - nos[j].x, dy = nos[i].y - nos[j].y, d = Math.sqrt(dx * dx + dy * dy);
      if (d < DIST) a.push([i, j, d]);
    }
    return a;
  }

  function quadro() {
    ctx.clearRect(0, 0, w, h);
    var i, e, ar = arestas();
    for (i = 0; i < ar.length; i++) {
      e = ar[i];
      ctx.strokeStyle = 'rgba(59,130,255,' + (0.28 * (1 - e[2] / DIST)).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(nos[e[0]].x, nos[e[0]].y); ctx.lineTo(nos[e[1]].x, nos[e[1]].y); ctx.stroke();
    }
    for (i = 0; i < nos.length; i++) {
      ctx.fillStyle = 'rgba(134,182,255,.7)';
      ctx.beginPath(); ctx.arc(nos[i].x, nos[i].y, 1.7, 0, 6.2832); ctx.fill();
    }
    if (!reduzir) {
      if (pacotes.length < 6 && ar.length && Math.random() < .03) {
        e = ar[Math.floor(Math.random() * ar.length)];
        pacotes.push({ a: e[0], b: e[1], t: 0 });
      }
      for (i = pacotes.length - 1; i >= 0; i--) {
        var p = pacotes[i]; p.t += .012;
        if (p.t >= 1) { pacotes.splice(i, 1); continue; }
        var x = nos[p.a].x + (nos[p.b].x - nos[p.a].x) * p.t, y = nos[p.a].y + (nos[p.b].y - nos[p.a].y) * p.t;
        ctx.fillStyle = '#9cc4ff'; ctx.shadowColor = '#3b82ff'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 6.2832); ctx.fill(); ctx.shadowBlur = 0;
      }
      for (i = 0; i < nos.length; i++) {
        var n = nos[i]; n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
    }
  }

  function loop() {
    if (!rodando) return;
    quadro();
    requestAnimationFrame(loop);
  }
  function iniciar() {
    if (reduzir || rodando || !visivel || document.hidden) return;
    rodando = true; requestAnimationFrame(loop);
  }
  function parar() { rodando = false; }

  medir(); quadro();
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { medir(); quadro(); }, 150); });
  document.addEventListener('visibilitychange', function () { document.hidden ? parar() : iniciar(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visivel = en[0].isIntersecting; visivel ? iniciar() : parar(); }).observe(cv.parentElement);
  }
  iniciar();
})();
