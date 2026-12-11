(() => {
  "use strict";
  const panel = document.querySelector('#beta-panel');
  const {people,records,merchant,fish} = window.HAIGOU_BETA;
  const picture = (name) => window.HAIGOU_PREVIEWS?.[name + '.jpeg'] ?? 'assets/previews/' + name + '.jpg';
  const form = (kind,label,placeholder,withButton=true) => `<form class="beta-form" data-beta-form="${kind}" role="search"><input name="query" type="search" aria-label="${label}" placeholder="${placeholder}" required autocomplete="off">${withButton ? '<button class="primary">搜索</button>' : ''}</form>`;
  const home = '<a class="beta-back" href="#">返回海购</a>';
  const contact = () => `<div class="beta-sheet">${home}<h1>联系我们</h1><p>查找海购官方客服或核对客服档案。</p>${form('contact','搜索客服名称','可以搜索官方客服名称')}<div class="beta-results" aria-live="polite"><p>人工客服受理时间 09:00–21:00</p></div></div>`;
  const merchantView = () => `<div class="beta-sheet">${home}<h1>${merchant}</h1><p>经营范围包括晾晒鱼干、水产及海味礼盒。<a class="beta-merchant-link" href="#archive">商家详细页面</a></p><h2>在售商品</h2><div class="beta-fish-grid">${fish.map(id=>{
    const item=byId.get(id);
    return `<article class="product"><button class="product-link" data-product="${id}"><img class="product-photo contain-photo" src="${productPhoto(item)}" alt=""><span class="product-info">${item.name}<br><b class="price">¥${price(item.price)}</b></span></button></article>`;
  }).join('')}</div></div>`;
  let foundRecords = false;
  function recordList() {
    return '<ol class="beta-record-list">' + records.map((item,index)=>`<li><a href="#record-${index+1}"><small>献祭记录 ${String(index+1).padStart(2,'0')}</small>${item.title}</a></li>`).join('') + '</ol>';
  }
  function archive() {
    return `<div class="beta-dark">${form('archive','搜索档案','搜索',false)}<div class="beta-results" aria-live="polite">${foundRecords ? recordList() : ''}</div></div>`;
  }
  function record(index) {
    const item=records[index];
    return `<article class="beta-dark beta-record"><a class="beta-back" href="#archive">返回记录</a><h1>${item.title}</h1><p>登记日期 ${item.date} · 内部归档</p>${item.body.map(text=>`<p>${text}</p>`).join('')}<p>献祭编号 <mark>${item.code}</mark></p></article>`;
  }
  function route() {
    const hash = location.hash;
    const match = /^#record-([1-5])$/.exec(hash);
    const isArchive = hash === '#archive' || !!match;
    const showing = isArchive || hash === '#contact' || hash === '#merchant';
    document.body.classList.toggle('beta-route',showing);
    document.body.classList.toggle('beta-archive',isArchive);
    panel.hidden = !showing;
    if (!showing) return;
    panel.innerHTML = hash === '#contact' ? contact() : hash === '#merchant' ? merchantView() :
      match ? record(Number(match[1])-1) : archive();
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);
  document.querySelector('.brand').addEventListener('click',()=>{
    if (location.hash) location.hash = '';
  });
  route();
  panel.addEventListener('submit',event=>{
    event.preventDefault();
    const fields = new FormData(event.target);
    const term = String(fields.get('query') ?? '').trim();
    const results = panel.querySelector('.beta-results');
    if (event.target.dataset.betaForm === 'archive') {
      foundRecords = term === '献祭';
      results.innerHTML = foundRecords ? recordList() : '<p>未找到记录。</p>';
      return;
    }
    const identity = people.find(person=>person.name === term);
    if (!identity) {
      results.innerHTML = term === '海购客服' ? '<p><strong>海购客服</strong><br>订单、配送及售后咨询 · 09:00–21:00</p>' : '<p>没有找到该客服。请核对姓名后重试。</p>';
      return;
    }
    results.innerHTML = `<article class="beta-id"><div><h2>${identity.name}</h2><dl><dt>归档编号</dt><dd>${identity.number}</dd><dt>登记岗位</dt><dd>${identity.role}</dd><dt>资料状态</dt><dd>存档</dd></dl><p>联系电话 <span class="beta-phone">${identity.phone}</span></p></div><div class="beta-id-photos"><figure><img src="${picture('beta-id-' + identity.id)}" alt="证件照片"><figcaption>登记照片</figcaption></figure><figure><img src="${picture('beta-horror-' + identity.id)}" alt="异常复核照片"><figcaption>复核照片</figcaption></figure></div></article>`;
  });

  let audio;
  let track;
  let audioButton;
  let muted = false;
  function stopSound() {
    if (track) {
      track.stop();
      track = undefined;
    }
  }
  function startSound() {
    if (track || muted) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio ??= new Audio();
    if (audio.state === 'suspended') audio.resume().catch(()=>{});
    const seconds = 4;
    const length = audio.sampleRate*seconds;
    const buffer = audio.createBuffer(1,length,audio.sampleRate);
    const wave = buffer.getChannelData(0);
    let phase=0;
    let random=32721;
    let low=0;
    for(let i=0;i<length;i++){
      const t=i/audio.sampleRate;
      phase+=2*Math.PI*(620+180*Math.sin(t*2.9)+36*Math.sin(t*51))/audio.sampleRate;
      random=(Math.imul(random,1664525)+1013904223)>>>0;
      const noise=random/2147483648-1;
      low+=.08*(noise-low);
      const edge=Math.min(1,t/.12,(seconds-t)/.15);
      const cry=.44+.56*Math.sin(Math.PI*t/seconds)**2;
      wave[i]=edge*cry*(.29*Math.sin(phase)+.18*Math.sin(2.031*phase)+.11*Math.sin(3.127*phase)+.2*(noise-low));
    }
    const volume=audio.createGain();
    volume.gain.value=.15;
    volume.connect(audio.destination);
    track=audio.createBufferSource();
    track.buffer=buffer;
    track.loop=true;
    track.connect(volume);
    track.start();
  }
  document.querySelector('[data-action=refresh]').addEventListener('click',()=>{
    if (!document.body.hasAttribute('data-corruption-terminal')) return;
    if (!audioButton) {
      audioButton=document.createElement('button');
      audioButton.className='beta-sound';
      audioButton.type='button';
      audioButton.textContent='关闭尖叫';
      audioButton.addEventListener('click',()=>{
        muted=!muted;
        audioButton.textContent=muted?'开启尖叫':'关闭尖叫';
        if(muted)stopSound();else startSound();
      });
      document.body.append(audioButton);
    }
    startSound();
  });
  window.addEventListener('pagehide',stopSound);
})();
