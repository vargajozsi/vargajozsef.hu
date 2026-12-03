// Szélmező / termik-áramlás háttér (p5.js, instance mode)
// - halvány türkiz áramvonalak egy Perlin-zaj alapú szélmezőben
// - néhány lassan sodródó "termik", ami felfelé csavarja az áramlást
// - az egér / ujj enyhén eltéríti a vonalakat
// - prefers-reduced-motion vagy ?static=1: egyetlen mozdulatlan kép
// - háttérbe tett fülön megáll
// - ?debug=1: fps és részecskeszám a bal alsó sarokban

(function () {
  "use strict";

  const params = new URLSearchParams(location.search);
  const DEBUG = params.has("debug");
  const STATIC =
    params.get("static") === "1" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const COLORS = {
    bg: [10, 15, 22], // #0a0f16, ugyanaz, mint a CSS háttér
    teal: [100, 255, 218], // #64ffda
    ice: [204, 214, 246], // #ccd6f6
    pink: [255, 11, 86], // #ff0b56
  };

  const sketch = (p) => {
    let particles = [];
    let thermals = [];
    let zoff = 0;
    let lastW = 0;
    let lastH = 0;
    let isSmall = false;
    const pointer = { x: -9999, y: -9999, energy: 0 };

    const NOISE_SCALE = 0.0016; // nagy, nyugodt örvények
    const WIND = 0.35; // állandó enyhe nyugati szél (balról jobbra)
    let TRAIL = 38; // ennyi pontból áll egy áramvonal-csík

    function particleCount() {
      const area = p.width * p.height;
      const n = Math.round(area / (isSmall ? 2600 : 2000));
      return Math.max(140, Math.min(n, isSmall ? 420 : 1000));
    }

    // színcsoportok: egy csoport egyetlen path-ként rajzolódik (gyors)
    const GROUPS = [
      { c: COLORS.teal, a: 0.3 },
      { c: COLORS.ice, a: 0.2 },
      { c: COLORS.pink, a: 0.55 },
    ];
    function pickColor() {
      const r = Math.random();
      if (r < 0.012) return 2;
      if (r < 0.3) return 1;
      return 0;
    }

    function newParticle(anywhere) {
      const x = anywhere ? Math.random() * p.width : -10;
      const y = Math.random() * p.height;
      return {
        x,
        y,
        hist: [x, y], // az utolsó TRAIL pont (x, y párok)
        speed: 0.7 + Math.random() * 1.0,
        life: 200 + Math.random() * 400,
        g: pickColor(),
      };
    }

    function makeThermals() {
      const n = isSmall ? 2 : 3;
      thermals = [];
      for (let i = 0; i < n; i++) {
        thermals.push({
          x: p.width * (0.2 + 0.6 * Math.random()),
          y: p.height * (0.3 + 0.6 * Math.random()),
          r: Math.min(p.width, p.height) * (0.18 + Math.random() * 0.12),
          drift: 0.15 + Math.random() * 0.2,
        });
      }
    }

    // az áramlás iránya egy adott pontban (vx, vy)
    function field(x, y) {
      const a = p.noise(x * NOISE_SCALE, y * NOISE_SCALE, zoff) * p.TWO_PI * 2;
      let vx = Math.cos(a) * 0.8 + WIND;
      let vy = Math.sin(a) * 0.8;

      // termikek: felfelé emelő, enyhén csavarodó áramlás
      for (const t of thermals) {
        const dx = x - t.x;
        const dy = y - t.y;
        const d2 = dx * dx + dy * dy;
        const r2 = t.r * t.r;
        if (d2 < r2) {
          const k = 1 - d2 / r2;
          vx += (-dy / t.r) * 0.6 * k;
          vy += (dx / t.r) * 0.6 * k - 1.1 * k;
        }
      }

      // mutató: finom örvény a kurzor körül
      if (pointer.energy > 0.01) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const d2 = dx * dx + dy * dy;
        const R = isSmall ? 110 : 170;
        if (d2 < R * R) {
          const k = (1 - d2 / (R * R)) * pointer.energy;
          vx += (-dy / R) * 1.8 * k + (dx / R) * 0.6 * k;
          vy += (dx / R) * 1.8 * k + (dy / R) * 0.6 * k;
        }
      }
      const len = Math.hypot(vx, vy) || 1;
      return [vx / len, vy / len];
    }

    function drawStatic() {
      // mozdulatlan kép: rövid áramvonalak kirajzolása egyszer
      p.clear();
      const seeds = Math.round(particleCount() * 0.9);
      p.strokeWeight(1);
      for (let i = 0; i < seeds; i++) {
        const g = GROUPS[pickColor()];
        p.stroke(...g.c, g.a * 255);
        let x = Math.random() * p.width;
        let y = Math.random() * p.height;
        p.noFill();
        p.beginShape();
        for (let s = 0; s < 40; s++) {
          p.vertex(x, y);
          const [vx, vy] = field(x, y);
          x += vx * 4;
          y += vy * 4;
        }
        p.endShape();
      }
    }

    function reset() {
      isSmall = Math.min(p.width, p.height) < 700;
      TRAIL = isSmall ? 26 : 38;
      makeThermals();
      particles = [];
      const n = particleCount();
      for (let i = 0; i < n; i++) particles.push(newParticle(true));
      p.clear();
    }

    p.setup = () => {
      const c = p.createCanvas(window.innerWidth, window.innerHeight);
      c.elt.setAttribute("aria-hidden", "true");
      p.pixelDensity(1);
      lastW = p.width;
      lastH = p.height;
      reset();
      if (STATIC) {
        drawStatic();
        p.noLoop();
      } else {
        p.frameRate(isSmall ? 30 : 60);
      }
      document.documentElement.classList.add("szelmezo-kesz");
    };

    p.draw = () => {
      // átlátszó vászon: minden képkockát tisztán rajzolunk újra,
      // a csíkok a részecskék eltárolt útvonalából jönnek (nincs "szellemkép")
      p.clear();
      for (let i = 0; i < particles.length; i++) {
        const q = particles[i];
        const [vx, vy] = field(q.x, q.y);
        q.x += vx * q.speed;
        q.y += vy * q.speed;
        q.life--;
        q.hist.push(q.x, q.y);
        if (q.hist.length > TRAIL * 2) q.hist.splice(0, 2);
        if (
          q.life < 0 ||
          q.x < -20 ||
          q.x > p.width + 20 ||
          q.y < -20 ||
          q.y > p.height + 20
        ) {
          particles[i] = newParticle(Math.random() < 0.6);
        }
      }

      // csoportonként két menet: halványabb farok, erősebb fej
      const ctx = p.drawingContext;
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      for (let gi = 0; gi < GROUPS.length; gi++) {
        const g = GROUPS[gi];
        for (let pass = 0; pass < 2; pass++) {
          const alpha = pass === 0 ? g.a * 0.4 : g.a;
          ctx.strokeStyle = `rgba(${g.c[0]},${g.c[1]},${g.c[2]},${alpha})`;
          ctx.beginPath();
          for (const q of particles) {
            if (q.g !== gi) continue;
            const h = q.hist;
            const n = h.length / 2;
            if (n < 2) continue;
            const mid = Math.floor(n / 2);
            const from = pass === 0 ? 0 : mid;
            const to = pass === 0 ? mid : n - 1;
            ctx.moveTo(h[from * 2], h[from * 2 + 1]);
            for (let k = from + 1; k <= to; k++) ctx.lineTo(h[k * 2], h[k * 2 + 1]);
          }
          ctx.stroke();
        }
      }

      // termikek lassan sodródnak a széllel, a jobb szélen újraindulnak
      for (const t of thermals) {
        t.x += t.drift;
        if (t.x - t.r > p.width) {
          t.x = -t.r;
          t.y = p.height * (0.3 + 0.6 * Math.random());
        }
      }

      zoff += 0.0009;
      pointer.energy *= 0.96;

      if (DEBUG) {
        p.noStroke();
        p.fill(...COLORS.bg);
        p.rect(8, p.height - 30, 190, 22);
        p.fill(...COLORS.teal);
        p.textSize(12);
        p.text(
          Math.round(p.frameRate()) + " fps · " + particles.length + " részecske",
          14,
          p.height - 14
        );
      }
    };

    p.windowResized = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // mobilon a címsor ki-be csúszása ne indítsa újra a rajzot
      if (w === lastW && Math.abs(h - lastH) < 140) return;
      lastW = w;
      lastH = h;
      p.resizeCanvas(w, h);
      reset();
      if (STATIC) drawStatic();
    };

    // a vászon nem kap egéreseményt (pointer-events: none), ezért az ablakot figyeljük
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.energy = 1;
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", () => {
      if (STATIC) return;
      if (document.hidden) p.noLoop();
      else p.loop();
    });
  };

  const holder = document.getElementById("szelmezo");
  if (holder && window.p5) new window.p5(sketch, holder);
})();
