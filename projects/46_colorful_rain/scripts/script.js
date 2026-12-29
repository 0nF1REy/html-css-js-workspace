(function () {
  var canvas = document.getElementById("rain");
  var ctx = canvas.getContext("2d");

  var PALETTE = [
    [255, 45, 58],
    [255, 200, 61],
    [255, 255, 255],
    [31, 211, 91],
    [201, 214, 223],
  ];

  var drops = [];
  var width = 0;
  var height = 0;
  var dpr = 1;
  var wind = 0.18;
  var windTarget = 0.18;
  var last = performance.now();
  var clock = 0;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function colorAt(t) {
    var n = PALETTE.length;
    t = (((t % 1) + 1) % 1) * n;

    var i = Math.floor(t);
    var f = t - i;
    var a = PALETTE[i % n];
    var b = PALETTE[(i + 1) % n];

    return [
      a[0] + (b[0] - a[0]) * f,
      a[1] + (b[1] - a[1]) * f,
      a[2] + (b[2] - a[2]) * f,
    ];
  }

  function makeDrop(startAnywhere) {
    var depth = Math.random();

    return {
      x: rand(-height * 0.3, width + 50),
      y: startAnywhere ? rand(0, height) : rand(-height * 0.3, -20),
      len: 12 + depth * 38,
      size: 0.8 + depth * 2.2,
      speed: 110 + depth * 260,
      alpha: 0.35 + depth * 0.65,
      phase: Math.random(),
      rate: rand(0.05, 0.14),
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var count = Math.max(
      90,
      Math.min(320, Math.round((width * height) / 5500)),
    );

    while (drops.length < count) {
      drops.push(makeDrop(true));
    }

    drops.length = count;
  }

  function frame(now) {
    var dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    clock += dt;
    wind += (windTarget - wind) * Math.min(1, dt * 3);

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    for (var i = 0; i < drops.length; i++) {
      var d = drops[i];
      var vy = d.speed;
      var vx = d.speed * wind;

      d.x += vx * dt;
      d.y += vy * dt;

      if (d.y - d.len > height || d.x > width + 100 || d.x < -150) {
        var nd = makeDrop(false);

        d.x = nd.x;
        d.y = nd.y;
        d.len = nd.len;
        d.size = nd.size;
        d.speed = nd.speed;
        d.alpha = nd.alpha;
        d.phase = nd.phase;
        d.rate = nd.rate;
      }

      var c = colorAt(clock * d.rate + d.phase);
      var r = Math.round(c[0]);
      var g = Math.round(c[1]);
      var b = Math.round(c[2]);

      var mag = Math.sqrt(vx * vx + vy * vy);
      var tx = d.x - (vx / mag) * d.len;
      var ty = d.y - (vy / mag) * d.len;

      var grad = ctx.createLinearGradient(tx, ty, d.x, d.y);

      grad.addColorStop(0, "rgba(" + r + "," + g + "," + b + ",0)");
      grad.addColorStop(
        1,
        "rgba(" + r + "," + g + "," + b + "," + d.alpha + ")",
      );

      ctx.strokeStyle =
        "rgba(" + r + "," + g + "," + b + "," + d.alpha * 0.12 + ")";
      ctx.lineWidth = d.size * 4;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();

      ctx.strokeStyle = grad;
      ctx.lineWidth = d.size;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();

      ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + d.alpha + ")";
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.size * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  function steer(x) {
    windTarget = (x / width - 0.5) * 0.9;
  }

  window.addEventListener("pointermove", function (e) {
    steer(e.clientX);
  });

  window.addEventListener("resize", resize);

  resize();
  requestAnimationFrame(frame);
})();
