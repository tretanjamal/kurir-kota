/* Scene: scaler 1280x720 (letterbox), loop rAF berbasis delta, manajer scene dengan transisi */
(function (root) {
  var W = 1280, H = 720;
  var Stage = { el: null, scale: 1 };

  /* Scaler */
  function fit() {
    var vw = root.innerWidth, vh = root.innerHeight;
    var tall = vh > vw;
    if (!tall) Stage.tall = null;                       // sudah mendatar: ajakan muncul lagi bila ditegakkan
    var turn = tall && Stage.tall === 'turn';           // kanvas diputar 90 derajat (ponsel dengan kunci rotasi)
    var s = turn ? Math.min(vw / H, vh / W) : Math.min(vw / W, vh / H);
    Stage.scale = s;
    // layar kecil: area ketuk tombol diperluas (tampilan tetap) agar tiap tombol >= 44 px sungguhan; maks. 12 px logis agar tombol bertetangga tidak bertumpuk
    document.documentElement.style.setProperty('--pad', Math.min(12, Math.max(0, (44 / s - 64) / 2)).toFixed(1) + 'px');
    Stage.el.style.transform = turn
      ? 'translate(' + (vw + H * s) / 2 + 'px,' + (vh - W * s) / 2 + 'px) rotate(90deg) scale(' + s + ')'
      : 'translate(' + (vw - W * s) / 2 + 'px,' + (vh - H * s) / 2 + 'px) scale(' + s + ')';
    Stage.asking = tall && !Stage.tall;
    document.getElementById('rotate').style.display = Stage.asking ? 'flex' : 'none';
    pauseCheck();
  }

  function touchDevice() { return !!(root.matchMedia && matchMedia('(pointer: coarse)').matches); }
  /* tombol di ajakan putar. Ponsel: coba layar penuh + kunci lanskap (fullscreen.js); bila layar tetap tegak, kanvasnya yang diputar.
     Komputer (mis. bingkai pratinjau yang tegak): layar tidak bisa diputar, jadi gim tampil kecil apa adanya. */
  function onRotateButton() {
    Aud.init();
    if (!touchDevice()) { Stage.tall = 'small'; return fit(); }
    if (root.FS && FS.supported() && !FS.isFull()) FS.toggle();
    setTimeout(function () { if (root.innerHeight > root.innerWidth) { Stage.tall = 'turn'; fit(); } }, 700);
  }
  function pauseCheck() {   // jeda saat tab tersembunyi atau ajakan putar tampil (waktu Paket Kilat tidak berjalan)
    var p = document.hidden || !!Stage.asking;
    if (Loop.paused && !p) Loop.last = performance.now();
    if (Stage.asking && root.Voice) Voice.stop();
    Loop.paused = p;
  }

  /* Loop */
  var Loop = {
    fns: [], last: 0, paused: false,
    add: function (fn) { Loop.fns.push(fn); },
    remove: function (fn) { var i = Loop.fns.indexOf(fn); if (i >= 0) Loop.fns.splice(i, 1); },
    start: function () {
      function tick(ts) {
        var dt = Math.min(ts - Loop.last, 50) / 1000;
        Loop.last = ts;
        if (!Loop.paused && dt > 0) {
          Tween.update(dt);
          for (var i = 0; i < Loop.fns.length; i++) Loop.fns[i](dt);
        }
        root.requestAnimationFrame(tick);
      }
      Loop.last = performance.now();
      root.requestAnimationFrame(tick);
    }
  };
  document.addEventListener('visibilitychange', function () {
    var hid = document.hidden;
    pauseCheck();
    Aud.setHidden(hid);
    if (hid) Voice.stop();
  });

  /* Scenes */
  var Scenes = {
    reg: {}, cur: null, name: '', root: null, cover: null, busy: false,
    add: function (n, s) { Scenes.reg[n] = s; },
    go: function (name, params) {
      if (Scenes.busy) return Promise.resolve();
      Scenes.busy = true;
      var op = { v: 0 };
      var out = Scenes.cur ? Tween.run(160, function (e) { Scenes.cover.style.opacity = e; }, Ease.easeOutQuad) : Promise.resolve();
      return out.then(function () {
        if (Scenes.cur && Scenes.cur.exit) Scenes.cur.exit();
        Voice.stop();
        Tween.clear();
        Loop.fns.length = 0;
        Scenes.root.innerHTML = '';
        Scenes.name = name;
        Scenes.cur = Scenes.reg[name];
        Scenes.cur.enter(Scenes.root, params || {});
        if (Scenes.cur.update) Loop.add(Scenes.cur.update);
        return Tween.run(220, function (e) { Scenes.cover.style.opacity = 1 - e; }, Ease.easeOutQuad);
      }).then(function () { Scenes.busy = false; }, function (e) { Scenes.busy = false; throw e; });   // jangan macet bila enter() melempar error
    }
  };

  function boot() {
    Stage.el = document.getElementById('stage');
    Scenes.root = document.getElementById('scene-root');
    Scenes.cover = document.getElementById('cover');
    root.addEventListener('resize', fit);
    root.addEventListener('orientationchange', fit);
    var P = STR.portrait, act = touchDevice() ? P.turn : P.small, b = document.getElementById('rotate-btn');
    document.getElementById('rotate-en').textContent = P.title.en; document.getElementById('rotate-id').textContent = P.title.id;
    b.innerHTML = '<span lang="en">' + act.en + '</span><small lang="id">' + act.id + '</small>'; b.addEventListener('click', onRotateButton);
    fit();
    Loop.start();
  }
  root.Stage = Stage; root.Loop = Loop; root.Scenes = Scenes; root.bootStage = boot;
})(window);
