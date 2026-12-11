(() => {
  "use strict";

  const refresh = document.querySelector('[data-action="refresh"]');
  const body = document.body;
  const originals = new WeakMap();
  const blackout = new Set(['headphones','coffee','camera','chair']);
  const censored = new Set(['jacket','lamp','skincare','notebook','laptop']);
  const typos = new Map([
    ['冬日好物节','冬日好物莭'],
    ['精选烘焙豆','精选烘焙逗'],
    ['栖木生活馆','栖木生话馆']
  ]);
  const glyphs = ['锟斤拷','锟斤拷','烫烫烫','锟斤拷','屯屯屯','烫烫烫'];
  const layers = document.createElement('div');
  layers.className = 'corruption-effects';
  layers.setAttribute('aria-hidden','true');
  layers.innerHTML = '<div class="corruption-membrane"></div><div class="corruption-tracking"></div><div class="corruption-grain"></div><div class="corruption-shade"></div><div class="corruption-glyphs"></div>';
  const refreshPulse = document.createElement('div');
  refreshPulse.className = 'refresh-pulse';
  refreshPulse.setAttribute('aria-hidden','true');
  refreshPulse.innerHTML = '<span></span>';
  body.append(layers,refreshPulse);

  const distortion = document.createElement('div');
  distortion.hidden = true;
  distortion.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true"><defs>' +
    '<filter id="haigou-tracking" x="-3%" y="-2%" width="106%" height="104%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency=".003 .17" numOctaves="1" seed="13" result="signal"/>' +
    '<feColorMatrix in="signal" type="matrix" values="1.2 0 0 0 -.10  0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 1" result="offsets"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="offsets" scale="8" xChannelSelector="R" yChannelSelector="B"/>' +
    '</filter></defs></svg>';

  let count = 0;
  let stage = 0;
  let figureSource;
  let artPrepared = false;
  let tissueSource;
  let tissueView;
  let tissueFrame = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const runningRefresh = [];

  function playRefresh() {
    for (const animation of runningRefresh) animation.cancel();
    runningRefresh.length = 0;
    const shortest = reduceMotion.matches;
    const progress = refreshPulse.firstElementChild;
    if (!shortest) {
      runningRefresh.push(refresh.querySelector('.icon').animate(
        [{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],
        {duration:380,easing:'cubic-bezier(.3,.05,.2,1)'}
      ));
    }
    runningRefresh.push(progress.animate([
      {transform:shortest ? 'scaleX(1)' : 'scaleX(.06)',opacity:.78},
      {transform:shortest ? 'scaleX(1)' : 'scaleX(.57)',opacity:.75,offset:.54},
      {transform:'scaleX(1)',opacity:0}
    ],{duration:shortest ? 160 : 385,easing:'ease-out'}));
    runningRefresh.push(refreshPulse.animate([
      {opacity:0},{opacity:1,offset:.18},{opacity:.75,offset:.46},{opacity:0}
    ],{duration:shortest ? 160 : 415,easing:'ease-out'}));
  }

  function startTissueMotion() {
    if (stage !== 24 || !tissueSource || tissueFrame || reduceMotion.matches) return;
    if (!tissueView) {
      tissueView = document.createElement('canvas');
      tissueView.width = tissueSource.width;
      tissueView.height = tissueSource.height;
      layers.querySelector('.corruption-membrane').append(tissueView);
    }
    const width = tissueSource.width;
    const height = tissueSource.height;
    const firstPass = document.createElement('canvas');
    firstPass.width = width;
    firstPass.height = height;
    const horizontal = firstPass.getContext('2d');
    const vertical = tissueView.getContext('2d');
    horizontal.imageSmoothingEnabled = false;
    vertical.imageSmoothingEnabled = false;
    let previousFrame = -Infinity;

    function renderTissue(now) {
      if (now - previousFrame >= 42) {
        const seconds = now / 1000;
        const wave = Math.sin(seconds * .7);
        horizontal.fillStyle = '#22070a';
        horizontal.fillRect(0,0,width,height);
        vertical.fillStyle = '#22070a';
        vertical.fillRect(0,0,width,height);
        for (let row = 0; row < height; row += 2) {
          const curve = Math.sin(row * .079 + seconds * 1.21) * 4 + Math.sin(row * .18 - seconds * .92) * 2;
          horizontal.drawImage(tissueSource,0,row,width,2,Math.round(curve) - 7,row,width + 14,2);
        }
        for (let column = 0; column < width; column += 2) {
          const curve = Math.sin(column * .081 - seconds * 1.33) * 4 + Math.sin(column * .19 + seconds * .72) * 2;
          vertical.drawImage(firstPass,column,0,2,height,column,Math.round(curve) - 7,2,height + 14 + wave * 2);
        }
        previousFrame = now;
      }
      tissueFrame = requestAnimationFrame(renderTissue);
    }
    tissueFrame = requestAnimationFrame(renderTissue);
  }

  reduceMotion.addEventListener('change',() => {
    if (!reduceMotion.matches) {
      startTissueMotion();
      return;
    }
    cancelAnimationFrame(tissueFrame);
    tissueFrame = 0;
  });

  function hash(value) {
    let number = 2166136261;
    for (let i = 0; i < value.length; i++) number = Math.imul(number ^ value.charCodeAt(i),16777619);
    return number >>> 0;
  }

  function garble(length, seed) {
    let text = '';
    for (let i = 0; i < length; i += 3) {
      text += glyphs[(seed + i + (i / 3) ** 2) % glyphs.length];
    }
    return text;
  }

  function applyText() {
    const walker = document.createTreeWalker(body,NodeFilter.SHOW_TEXT,{
      acceptNode(node) {
        return node.nodeValue.trim() && !node.parentElement.closest('script,style,.corruption-effects,.beta-sound')
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const fraction = stage === 17 ? 36 : stage === 18 ? 72 : 100;
    let index = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const record = originals.get(node);
      const original = record?.rendered === node.nodeValue ? record.original : node.nodeValue;
      const phrase = original.trim();
      const seed = hash(phrase + index++);
      let rendered = original;
      if (stage >= 17 && seed % 100 < fraction) {
        rendered = original.replace(phrase,garble(phrase.length,seed));
      } else if (typos.has(phrase)) {
        rendered = original.replace(phrase,typos.get(phrase));
      }
      if (rendered !== node.nodeValue) node.nodeValue = rendered;
      originals.set(node,{original,rendered});
    }
    if (stage >= 19) {
      document.title = '锟斤拷锟斤拷烫烫烫';
      document.getElementById('search').placeholder = '锟斤拷锟斤拷烫烫烫';
    }
  }

  function applyCards() {
    for (const card of document.querySelectorAll('.product-link')) {
      const id = card.dataset.product;
      card.classList.toggle('corruption-blackout',stage >= 15 && stage < 20 && blackout.has(id));
      card.classList.toggle('corruption-censored',stage === 16 && censored.has(id));
    }
    if (stage !== 24) return;
    for (const photo of document.querySelectorAll('.product-photo,.detail img,.cart-row img')) {
      if (photo.getAttribute('src') !== figureSource) photo.setAttribute('src',figureSource);
      photo.alt = '站立的黑色人形';
    }
  }

  function prepareArt() {
    if (artPrepared) return;
    artPrepared = true;
    const art = window.HAIGOU_ART;
    figureSource = art?.figure ?? 'assets/figure.jpeg';
    const figure = new Image();
    figure.src = figureSource;
    const texture = new Image();
    texture.onload = () => {
      const width = 208;
      const height = Math.round(width * texture.naturalHeight / texture.naturalWidth);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      context.drawImage(texture,0,0,width,height);
      tissueSource = canvas;
      startTissueMotion();
      context.imageSmoothingEnabled = false;
      const enlarged = document.createElement('canvas');
      enlarged.width = width * 5;
      enlarged.height = height * 5;
      const pixels = enlarged.getContext('2d');
      pixels.imageSmoothingEnabled = false;
      pixels.drawImage(canvas,0,0,enlarged.width,enlarged.height);
      body.style.setProperty('--aged-membrane','url("' + enlarged.toDataURL('image/jpeg',0.86) + '")');
    };
    texture.src = art?.membrane ?? 'assets/membrane.jpeg';

    const canvas = document.createElement('canvas');
    canvas.width = 144;
    canvas.height = 112;
    const context = canvas.getContext('2d');
    const frame = context.createImageData(canvas.width,canvas.height);
    let seed = 12839;
    for (let index = 0; index < frame.data.length; index += 4) {
      seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
      frame.data[index] = frame.data[index + 1] = frame.data[index + 2] = seed >>> 24;
      frame.data[index + 3] = seed >>> 16 & 255;
    }
    context.putImageData(frame,0,0);
    body.style.setProperty('--corruption-static','url("' + canvas.toDataURL() + '")');
  }

  function addFinalGlyphs() {
    const fill = layers.querySelector('.corruption-glyphs');
    for (let row = 0; row < 25; row++) {
      const line = document.createElement('span');
      const seed = hash('line-' + row);
      line.style.setProperty('--row',row);
      line.style.setProperty('--length',26 + seed % 34);
      line.style.setProperty('--skew', (seed % 15 - 7) + 'deg');
      line.style.setProperty('--offset',(-35 + seed % 52) + 'vw');
      line.style.setProperty('--strength',(0.28 + (seed % 36) / 100).toFixed(2));
      line.style.setProperty('--travel', (9 + seed % 16) + 'px');
      line.style.setProperty('--lurch-time',(5.4 + (seed % 45) / 10) + 's');
      line.style.setProperty('--lurch-delay',(-.3 * (row % 11) - 1) + 's');
      line.textContent = garble(92,seed);
      fill.append(line);
    }
  }

  function paint() {
    applyText();
    applyCards();
  }

  const sweep = new MutationObserver(() => {
    if (stage) paint();
  });
  for (const id of ['products','tabs','hero-controls','modal-body']) {
    sweep.observe(document.getElementById(id),{childList:true});
  }

  refresh.addEventListener('click',() => {
    playRefresh();
    count++;
    if (count > 24) {
      const depth = Math.min(10,count - 24);
      body.dataset.corruptionDecay = String(depth);
      body.dispatchEvent(new CustomEvent('haigou:decay',{detail:depth}));
      return;
    }
    if (count < 8 || count === 13 || count === 14) return;
    if (count === 8) prepareArt();
    stage = count;
    body.dataset.corruption = String(stage);
    if (stage === 12) {
      distortion.hidden = false;
      distortion.className = 'corruption-render-filter';
      body.append(distortion);
    }
    body.toggleAttribute('data-corruption-warp',stage >= 12);
    body.toggleAttribute('data-corruption-red',stage >= 20 && stage < 24);
    body.toggleAttribute('data-corruption-terminal',stage === 24);
    if (stage === 24) {
      addFinalGlyphs();
      startTissueMotion();
    }
    paint();
  });
})();
