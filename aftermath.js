(() => {
  "use strict";

  const effects = document.querySelector('.corruption-effects');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let scene;
  let liquid;
  let brush;
  let frame = 0;
  let lastFrame;
  const drops = [];
  const stains = [];
  const palette = [
    ['#2b0308','#690d15','#a9232b'],
    ['#2b200d','#52441f','#91805a']
  ];

  function mount() {
    scene = document.createElement('div');
    scene.className = 'aftermath';
    scene.innerHTML = '<div class="aftermath-tissue"></div><div class="aftermath-face"></div>' +
      '<div class="aftermath-crawler"><i class="crawler-body"></i><i class="crawler-head"></i>' +
      '<i class="crawler-arm crawler-left"><b></b></i><i class="crawler-arm crawler-right"><b></b></i></div>' +
      '<canvas class="aftermath-spill"></canvas>';
    effects.append(scene);
    liquid = scene.querySelector('canvas');
    brush = liquid.getContext('2d');
    window.addEventListener('resize',fitCanvas);
    fitCanvas();
  }

  function fitCanvas() {
    liquid.width = liquid.clientWidth;
    liquid.height = liquid.clientHeight;
    if (!frame) draw(0);
  }

  function addStain(x,y,radius,type) {
    if (stains.length >= 60) stains.shift();
    stains.push({x,y,radius,type,offset:Math.random() * 6});
  }

  function spray(depth,type,edge) {
    const amount = 23 + depth * 5;
    const width = liquid.width;
    const height = liquid.height;
    const gravity = (type === 1 ? 1120 : 880) * Math.max(.6,height / 720);
    const burstHeight = height * (.37 + depth * .047);
    const targetSpeed = Math.sqrt(2 * gravity * burstHeight);
    const lean = (Math.random() - .5) * .58;
    for (let i = 0; i < amount; i++) {
      const spread = (Math.random() - Math.random()) * (type === 1 ? .69 : 1.02);
      const speed = targetSpeed * (.62 + Math.random() * .52);
      const size = (type === 1 ? 2.1 : .7) + Math.random() ** 2 * (type === 1 ? 9 : 6);
      const angle = -Math.PI / 2 + lean + spread;
      const x = edge * width + (Math.random() - .5) * (type === 1 ? 30 : 23);
      if (reduceMotion.matches) {
        addStain(x / width + Math.cos(angle) * speed / width * .45,.52 + Math.random() * .48,size * 1.35,type);
      } else {
        if (drops.length >= 210) drops.shift();
        drops.push({
          x,y:height + 3 + Math.random() * 14,vx:Math.cos(angle) * speed,vy:Math.sin(angle) * speed,
          gravity,size,type,delay:Math.random() * .13 + (type === 1 ? .09 : 0),
          life:1.13 + Math.random() * .96,seed:Math.random()
        });
      }
    }
  }

  function draw(dt) {
    const width = liquid.width;
    const height = liquid.height;
    brush.clearRect(0,0,width,height);
    for (const stain of stains) {
      const [dark,tone] = palette[stain.type];
      const x = stain.x * width;
      const y = stain.y * height;
      const radius = stain.radius * 1.25;
      const pool = brush.createRadialGradient(x - radius * .18,y - radius * .1,1,x,y,radius * 1.34);
      pool.addColorStop(0,tone);
      pool.addColorStop(.66,dark);
      pool.addColorStop(1,'transparent');
      brush.globalAlpha = .76;
      brush.fillStyle = pool;
      brush.beginPath();
      for (let step = 0; step <= 18; step++) {
        const angle = step / 18 * Math.PI * 2;
        const edge = radius * (1 + .19 * Math.sin(angle * 5 + stain.offset) + .1 * Math.cos(angle * 3 - stain.offset));
        const px = x + Math.cos(angle + stain.offset) * edge;
        const py = y + Math.sin(angle) * edge * .81;
        if (step) brush.lineTo(px,py);
        else brush.moveTo(px,py);
      }
      brush.fill();
      if (stain.offset > 4.5) {
        brush.globalAlpha = .48;
        brush.strokeStyle = tone;
        brush.lineWidth = Math.max(1,radius * .19);
        brush.lineCap = 'round';
        brush.beginPath();
        brush.moveTo(x,y + radius * .37);
        brush.quadraticCurveTo(x + radius * .46,y + radius * .82,x + radius * .12,y + radius * 2.3);
        brush.stroke();
      }
    }

    for (let i = drops.length - 1; i >= 0; i--) {
      const drop = drops[i];
      if (drop.delay > 0) {
        drop.delay -= dt;
        continue;
      }
      const x = drop.x;
      const y = drop.y;
      drop.vy += drop.gravity * dt;
      drop.vx *= 1 - .29 * dt;
      drop.x += drop.vx * dt;
      drop.y += drop.vy * dt;
      drop.life -= dt;
      if (drop.life <= 0 || (drop.y > height + 26 && drop.vy > 0) || drop.x < -30 || drop.x > width + 30) {
        if (drop.seed > .67 && drop.y > 0 && drop.y < height) addStain(drop.x / width,drop.y / height,drop.size * 2.04,drop.type);
        drops.splice(i,1);
        continue;
      }
      const [dark,tone,shine] = palette[drop.type];
      brush.globalAlpha = .78;
      brush.lineCap = 'round';
      brush.lineWidth = drop.size * (drop.vy < -100 ? .73 : 1);
      brush.strokeStyle = dark;
      brush.beginPath();
      const tail = drop.type === 1 ? .028 : .015;
      brush.moveTo(x - drop.vx * tail,y - drop.vy * tail);
      brush.quadraticCurveTo(x,y,drop.x,drop.y);
      brush.stroke();
      brush.lineWidth = Math.max(.8,drop.size * .65);
      brush.strokeStyle = tone;
      brush.beginPath();
      brush.moveTo(x,y);
      brush.lineTo(drop.x,drop.y);
      brush.stroke();
      if (drop.seed > .62) {
        brush.fillStyle = shine;
        brush.fillRect(drop.x - 1,drop.y - 1,drop.size * .29,drop.size * .38);
      }
    }
    brush.globalAlpha = 1;
  }

  function animate(time) {
    const dt = lastFrame === undefined ? .016 : Math.min(.05,(time - lastFrame) / 1000);
    lastFrame = time;
    draw(dt);
    if (drops.length) {
      frame = requestAnimationFrame(animate);
    } else {
      frame = 0;
      lastFrame = undefined;
      draw(0);
    }
  }

  document.body.addEventListener('haigou:decay',(event) => {
    if (!scene) mount();
    const depth = event.detail;
    const face = Math.max(0,(depth - 4) / 6);
    scene.style.setProperty('--aftermath-sharpness',Math.min(.91,depth * .096));
    scene.style.setProperty('--face-presence',face * .89);
    scene.style.setProperty('--face-scale',.77 + depth * .052);
    scene.style.setProperty('--crawler-depth',Math.max(0,(depth - 3) / 7).toFixed(3));
    scene.style.setProperty('--aftermath-falloff',Math.min(.39,depth * .037));
    const origin = .28 + Math.random() * .43;
    if (depth >= 2) spray(depth,0,origin);
    if (depth >= 3) spray(depth,1,origin + (Math.random() - .5) * .29);
    if (depth >= 4) {
      const leftReaches = Math.random() > .5;
      scene.style.setProperty('--arm-left',(leftReaches ? 38 + Math.random() * 13 : 24 + Math.random() * 8) + 'deg');
      scene.style.setProperty('--arm-right',(leftReaches ? 24 + Math.random() * 10 : 38 + Math.random() * 15) + 'deg');
      scene.style.setProperty('--head-tilt',(7 + Math.random() * 26) + 'deg');
      scene.style.setProperty('--face-drift-x',(45 + Math.random() * 10) + '%');
      scene.style.setProperty('--face-drift-y',(40 + Math.random() * 12) + '%');
    }
    if (drops.length && !frame) frame = requestAnimationFrame(animate);
    else if (!drops.length) draw(0);
  });
})();
