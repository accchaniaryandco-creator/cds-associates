/* Light 3D effects for C D S & Associates. No libraries. Turns itself off
   for reduced-motion users, data-saver and very low-end devices. */
(function(){
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var c = navigator.connection || {};
  var weak = c.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 3);
  var root = document.documentElement;
  if (rm || weak) { root.classList.add('fx-off'); return; }
  root.classList.add('fx-on');

  /* 1. Hero: a slow 3D ledger grid drawn on a canvas (perspective-projected wave). */
  var hero = document.querySelector('.hero');
  if (hero) {
    var cv = document.createElement('canvas');
    cv.className = 'fx-grid'; cv.setAttribute('aria-hidden', 'true');
    hero.insertBefore(cv, hero.firstChild);
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var dark = matchMedia('(prefers-color-scheme: dark)').matches;
    var lineCol = dark ? '111,214,197' : '11,94,85', goldCol = '227,169,43';
    var mx = 0, my = 0, tx = 0, ty = 0;
    var raf = 0, ran = 0, last = 0, seen = true, LIMIT = 6000, COLS = 26, ROWS = 14, SP = 1;
    function size(){ var r = hero.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); COLS = W < 700 ? 16 : 26; draw(); }
    addEventListener('resize', size);
    hero.addEventListener('pointermove', function(e){ var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; });
    function proj(x, y, z, rotY, rotX){
      var cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
      var X = x * cy - z * sy, Z = x * sy + z * cy;
      var Y = y * cx - Z * sx; Z = y * sx + Z * cx;
      var f = 5.5 / (Z + 7); var n = W < 700; return [W * (n ? .5 : .62) + X * f * W * (n ? .16 : .09), H * (n ? .32 : .58) + Y * f * W * (n ? .16 : .09), f]; }
    function draw(){
      var t = ran / 1000;
      ctx.clearRect(0, 0, W, H);
      var rotY = -.55 + mx * .35 + Math.sin(t * .15) * .08, rotX = .95 + my * .2;
      var pts = [];
      for (var j = 0; j < ROWS; j++) { pts[j] = [];
        for (var i = 0; i < COLS; i++) {
          var x = (i - COLS / 2) * SP * .55, z = (j - ROWS / 2) * SP * .55;
          var y = Math.sin(i * .45 + t * .6) * .35 + Math.cos(j * .5 + t * .45) * .3;
          pts[j][i] = proj(x, y, z, rotY, rotX); } }
      ctx.lineWidth = 1;
      for (j = 0; j < ROWS; j++) for (i = 0; i < COLS; i++) {
        var p = pts[j][i], a = Math.max(0, Math.min(.5, (p[2] - .45) * 1.1)) * (W < 700 ? .5 : 1);
        ctx.strokeStyle = 'rgba(' + lineCol + ',' + a.toFixed(3) + ')';
        if (i < COLS - 1) { var q = pts[j][i + 1]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
        if (j < ROWS - 1) { var r2 = pts[j + 1][i]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(r2[0], r2[1]); ctx.stroke(); }
      }
      /* a few gold "entries" travelling along the ledger lines */
      for (var k = 0; k < 4; k++) {
        var jj = (3 + k * 3) % ROWS, ii = Math.floor((t * 2 + k * 5) % COLS), p2 = pts[jj][ii];
        ctx.fillStyle = 'rgba(' + goldCol + ',.85)'; ctx.beginPath(); ctx.arc(p2[0], p2[1], 2.6 * p2[2] + 1, 0, 6.283); ctx.fill(); }
    }
    function frame(now){
      raf = 0; if (last) ran += Math.min(now - last, 100); last = now;
      mx += (tx - mx) * .04; my += (ty - my) * .04; draw();
      if (ran < LIMIT) raf = requestAnimationFrame(frame);
    }
    /* one loop only; runs while the hero is on screen and the tab visible, then rests after ~6s */
    function start(){ if (!raf && seen && !document.hidden && ran < LIMIT) { last = 0; raf = requestAnimationFrame(frame); } }
    function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; }
    size();
    if ('IntersectionObserver' in window) new IntersectionObserver(function(en){
      seen = en[en.length - 1].isIntersecting; if (seen) start(); else stop();
    }).observe(hero);
    document.addEventListener('visibilitychange', function(){ if (document.hidden) stop(); else start(); });
    start();
  }

  /* 2. Cards tilt in 3D towards the pointer. */
  var cards = document.querySelectorAll('.index a, .folio, .facts li, .offices article, .office, .card, .ucard, .wgrid a');
  cards.forEach(function(el){
    el.classList.add('fx-tilt');
    el.addEventListener('pointermove', function(e){ var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = 'perspective(900px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg) translateZ(6px)'; });
    el.addEventListener('pointerleave', function(){ el.style.transform = ''; });
  });

  /* 3. Sections rise into place on scroll. */
  var secs = document.querySelectorAll('main section, body > section, .facts');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(en){ en.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    secs.forEach(function(s){ var r = s.getBoundingClientRect(); if (r.top > innerHeight) { s.classList.add('fx-rise'); io.observe(s); } });
  }
})();
