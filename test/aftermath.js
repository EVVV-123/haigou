(() => {
  "use strict";

  const effects = document.querySelector('.corruption-effects');
  let scene;

  function mount() {
    scene = document.createElement('div');
    scene.className = 'aftermath';
    scene.innerHTML = '<div class="aftermath-tissue"></div><div class="aftermath-face"></div>';
    effects.append(scene);
  }

  document.body.addEventListener('haigou:decay',(event) => {
    if (!scene) mount();
    const depth = event.detail;
    const face = Math.max(0,(depth - 4) / 6);
    scene.style.setProperty('--aftermath-sharpness',Math.min(.91,depth * .096));
    scene.style.setProperty('--face-presence',face * .89);
    scene.style.setProperty('--face-scale',.77 + depth * .052);
    scene.style.setProperty('--aftermath-falloff',Math.min(.39,depth * .037));
    if (depth >= 4) {
      scene.style.setProperty('--face-drift-x',(45 + Math.random() * 10) + '%');
      scene.style.setProperty('--face-drift-y',(40 + Math.random() * 12) + '%');
    }
  });
})();
