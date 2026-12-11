"use strict";

const icons = {
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Z M16 16l4 4',
  cart: 'M2 4h3l2.5 10h11l2-7H6 M9 19h.01 M17 19h.01 M8 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z M16 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  refresh: 'M20 9a8 8 0 1 0 0 6M20 4v5h-5',
  shirt: 'm4 6 4-3c.5 2 2 3 4 3s3.5-1 4-3l4 3 2 5-4 2-1-2v10H7V11l-1 2-4-2Z',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z M11 18h2',
  home: 'm3 10 9-7 9 7v10h-6v-6H9v6H3Z',
  beauty: 'M8 8h8v13H8Z M9 5l6-3v6H9Z M7 16h10',
  food: 'M5 8h12v6c0 4-2 6-6 6s-6-2-6-6Z M17 9h2a2 2 0 0 1 0 4h-2 M3 21h16 M9 3v2 M13 3v2',
  sports: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 3v18 M3 12h18 M6 5c6 4 6 10 0 14 M18 5c-6 4-6 10 0 14',
  baby: 'M12 6c5-1 9 2 9 7a9 9 0 0 1-18 0c0-4 3-7 7-7 2 0 3-1 3-2 M9 12h.01 M15 12h.01 M10 16q2 2 4 0',
  book: 'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3Z M12 6v15',
  chevron: 'm9 6 6 6-6 6',
  ticket: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Z M15 6v2m0 3v2m0 3v2',
  truck: 'M2 5h13v12H2Z M15 9h4l3 4v4h-7 M6 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z M18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
  shield: 'M12 2 4 6v5c0 5 3 8 8 11 5-3 8-6 8-11V6Z M8 12l3 3 5-6',
  headset: 'M4 13v-2a8 8 0 0 1 16 0v4c0 4-2 6-6 6h-2 M4 12h3v5H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z M20 12h-3v5h3a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2Z',
  heart: 'M12 20s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z'
};

const taxonomy = [
  ['服饰鞋包','外套 / 鞋靴','shirt'], ['数码家电','耳机 / 相机','phone'],
  ['家居百货','灯具 / 家具','home'], ['美妆个护','护肤 / 清洁','beauty'],
  ['食品饮料','咖啡 / 零食','food'], ['运动户外','装备 / 背包','sports'],
  ['母婴玩具','益智 / 积木','baby'], ['办公文具','纸笔 / 手账','book']
];

const goods = [
  ['jacket', '复古水洗牛仔外套 宽松翻领长袖夹克', '服饰鞋包', '西岸衣橱', 189, 259, 1248, ['浅蓝 / M','浅蓝 / L','浅蓝 / XL'], '今日特价', '挺括的水洗牛仔面料，适合叠穿。翻领、双胸袋和金属纽扣，日常休闲款。'],
  ['headphones', '头戴式无线蓝牙耳机 柔软包耳降噪款', '数码家电', '声场数码店', 269, 329, 938, ['曜石黑'], '人气好物', '包耳式软垫，可调头梁。支持无线连接，机身按键可调音量。'],
  ['sneakers', '复古红色缓震运动鞋 透气网面跑步鞋', '服饰鞋包', '步履运动社', 229, 299, 827, ['红色 / 38','红色 / 39','红色 / 40','红色 / 41','红色 / 42','红色 / 43'], '今日特价', '红色网面鞋身搭配缓震中底，适合日常通勤和轻量运动。'],
  ['coffee', '中深烘焙拼配咖啡豆 坚果巧克力风味', '食品饮料', '山谷咖啡烘焙室', 59.9, 79, 1088, ['250g 整豆','250g 研磨粉'], '店铺推荐', '以烤坚果和黑巧克力为主要风味，适合美式、手冲和奶咖。'],
  ['lamp', '简约桌面台灯 卧室床头阅读照明灯', '家居百货', '栖木生活馆', 129, 169, 653, ['标准款 / 暖光','标准款 / 白光'], '今日特价', '适合摆放在书桌或床头。灯罩收束光线，可选暖光或白光。'],
  ['camera', '微单数码相机 旅行便携套机 含标准变焦镜头', '数码家电', '定格摄影器材店', 3299, 3699, 288, ['标准套机','套机 + 相机包'], '新品', '轻便日常机身，配标准变焦镜头，可用于街拍、风景和视频拍摄。'],
  ['bag', '多隔层户外双肩包 轻便旅行通勤背包', '运动户外', '山岚户外', 149, 199, 578, ['标准款 / 20L','加大款 / 28L'], '人气好物', '主仓配有独立隔层，两侧可放水瓶和雨伞，适合短途旅行。'],
  ['skincare', '日常保湿护肤组合 温和补水护理套装', '美妆个护', '沐色护肤店', 169, 219, 324, ['日常护理组合'], '新品', '日常洁面及保湿组合，适合日常基础护肤。'],
  ['shirt', '纯棉圆领短袖 T 恤 男女同款基础打底衫', '服饰鞋包', '西岸衣橱', 45, 59, 1134, ['白色 / M','白色 / L','白色 / XL'], '今日特价', '平纹棉面料，常规圆领与落肩袖，适合单穿或搭配外套。'],
  ['chair', '北欧风木脚餐椅 简约靠背单人椅', '家居百货', '栖木生活馆', 239, 319, 186, ['单把','双把组合'], '店铺推荐', '简洁的弧形靠背与木质椅脚，可用作餐椅或书桌椅。'],
  ['watch', '简约石英腕表 圆形表盘日常手表', '服饰鞋包', '平日腕表店', 179, 219, 210, ['标准款'], '新品', '清晰刻度配简洁表盘，适合通勤搭配。'],
  ['chocolate', '醇香黑巧克力 便携分享装', '食品饮料', '一口甜食品店', 29.9, 39, 419, ['100g / 原味','2 × 100g / 原味'], '今日特价', '可可风味浓郁，独立小份，适合搭配咖啡和茶。'],
  ['notebook', '横线笔记本 随身手账会议记录本', '办公文具', '纸上文具店', 22, 32, 743, ['A5 / 单本','A5 / 两本装'], '人气好物', 'A5 随身尺寸，横线内页，方便用于学习笔记和会议记录。'],
  ['laptop', '轻薄笔记本电脑 便携办公 学生用本', '数码家电', '声场数码店', 3899, 4299, 94, ['16GB + 512GB','16GB + 1TB'], '今日特价', '轻巧机身配全尺寸键盘，面向日常办公、网课和文档编辑。'],
  ['plant', '室内多肉小盆栽 桌面绿植带盆', '家居百货', '青苔园艺小铺', 28, 35, 523, ['单盆','两盆组合'], '新品', '带盆多肉绿植，适合放在光线明亮的书桌或窗台。'],
  ['play', '彩色颗粒拼搭积木 益智拼插玩具套装', '母婴玩具', '小小世界玩具店', 79, 99, 490, ['基础套装 / 200 粒','扩展套装 / 350 粒'], '人气好物', '多种颜色和形状，可自由拼搭。含小颗粒，适合 6 岁以上儿童。']
].map(makeProduct);

function makeProduct([id,name,category,store,price,old,sold,variants,tag,description,photo,delivery='包邮',containPhoto=false]) {
  return {id,name,category,store,price:Math.round(price * 100),old:old === null ? null : old * 100,
    sold,variants,tag,description,photo,delivery,containPhoto};
}

const searchGoods = [
  ...window.HAIGOU_BETA.rows,
  ['look-chen','陈海生','家居百货',null,30,null,null,['照片'],'','黑白的海面。','look-chen.jpeg','包邮',true],
  ['look-lin','林秀兰','家居百货',null,30,null,null,['照片'],'','阴天的海面。','look-lin.jpeg','包邮',true],
  ['look-zhou','周宁','家居百货',null,30,null,null,['照片'],'','雾中的海面。','look-zhou.jpeg','包邮',true],
  ['market-date','2008.6.23','家居百货','53 63 63 52',20080623,null,null,['照片'],'','2008.6.23。','market-20080623.png','包邮',true],
  ['family-date','全家福 2008.6.23','家居百货',null,100,null,null,['照片'],'','一张全家福。','family-20080623.png','包邮',true],
  ['survey-customer','顾客满意度调查问卷 通用评估表','办公文具','纸上文具店',9.9,15,246,['A4 模板'],'问卷模板','用于整理顾客对消费体验的评分和意见。','survey-customer.jpeg','电子版'],
  ['survey-school','校园生活调查问卷 学生意见收集表','办公文具','方格办公用品店',12,18,136,['A4 模板'],'问卷模板','校园环境、食堂和公共设施意见收集表。','survey-school.jpeg','电子版'],
  ['survey-ocean','关于海洋的调查问卷','办公文具','纸上文具店',8,12,3,['A4 模板'],'问卷模板','关于海洋的调查问卷。',null,'电子版'],
  ['survey-service','门店服务调查问卷 到店反馈模板','办公文具','方格办公用品店',10.9,16,191,['A4 模板'],'问卷模板','记录门店服务评分、等候时间和改进建议。','survey-service.jpeg','电子版'],
  ['survey-market','消费习惯调查问卷 市场调研模板','办公文具','纸上文具店',15,22,329,['A4 模板'],'问卷模板','调查常用购物渠道和日常消费习惯。','survey-market.jpeg','电子版'],
  ['oak-frame','原木色桌摆相框 全家福照片框','家居百货','栖木生活馆',39,59,356,['5 寸','7 寸'],'店铺推荐','原木色桌摆相框，可横放或竖放。','oak-frame.jpeg'],
  ['white-frame','简约白色相框 全家福照片摆台','家居百货','照片与生活',29,45,493,['5 寸','7 寸'],'人气好物','白色细边框，适合放在书桌或置物架上。','white-frame.jpeg'],
  ['compact-camera','便携数码相机 日常拍照家用卡片机','数码家电','定格摄影器材店',699,829,188,['标准套装'],'店铺推荐','小巧机身，适合轻便随身拍摄。','compact-camera.jpeg']
].map(makeProduct);

const fumoGoods = [
  ['reimu','博丽灵梦',199,181,'经典款','红白巫女服与大蝴蝶结，经典坐姿款。'],
  ['marisa','雾雨魔理沙',199,164,'经典款','黑色魔法帽配白色蝴蝶结，经典坐姿款。'],
  ['cirno','琪露诺',189,136,'1.5 版','蓝色洋装与背后的冰晶翅膀，坐姿款。'],
  ['sakuya','十六夜咲夜',219,105,'1.5 版','银发双辫、蓝白女仆装，坐姿款。'],
  ['youmu','魂魄妖梦',215,91,'1.5 版','白发系黑色蝴蝶结，搭配绿色服装。'],
  ['aya','射命丸文',229,103,'风神录版','红色帽子配黑白服装，风神录造型。'],
  ['kaguya','蓬莱山辉夜',225,88,'经典款','黑色长发与粉色衣装，坐姿款。'],
  ['mokou','藤原妹红',225,96,'经典款','银白长发配大蝴蝶结，红白服装。'],
  ['remilia','蕾米莉亚·斯卡蕾特',179,121,'17 cm 款','红色系洋装与蝙蝠翅膀，17 cm 款。'],
  ['flandre','芙兰朵露·斯卡蕾特',179,149,'17 cm 款','金发、红色洋装与彩色水晶翅膀，17 cm 款。']
].map(([key,name,price,sold,version,description]) => {
  const id = 'fumo-' + key;
  return makeProduct([id,'Fumo ' + name + ' 毛绒坐姿玩偶','母婴玩具','毛绒收藏铺',price,null,sold,
    [version],'东方 Project',description,id + '.jpeg','包邮',true]);
});

const searchResults = new Map([
  ...window.HAIGOU_BETA.results,
  ['look',['look-chen','look-lin','look-zhou']],
  ['fumo',fumoGoods.map((item) => item.id)],
  ['2008.6.23',['market-date']],
  ['调查问卷',['survey-customer','survey-school','survey-ocean','survey-service','survey-market']],
  ['全家福',['oak-frame','camera','family-date','white-frame','compact-camera']]
]);

const campaigns = [
  {image:'winter',label:'12.10—12.20 · 海购冬日购',title:'冬日好物节',description:'当季外套、舒适鞋靴，换季好物一次购齐',button:'去逛冬装',category:'服饰鞋包'},
  {image:'coffee',label:'食品专场',title:'手冲咖啡季',description:'从咖啡豆到巧克力，选几样常备小食',button:'逛食品馆',category:'食品饮料'},
  {image:'headphones',label:'数码专场',title:'桌面焕新季',description:'耳机、相机和轻薄本，按需挑选',button:'逛数码馆',category:'数码家电'}
];

const $ = (selector, root = document) => root.querySelector(selector);
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"></path></svg>`;
const price = (cents) => (cents / 100).toFixed(cents % 100 ? 2 : 0);
const amount = (cents) => (cents / 100).toFixed(2);
const allGoods = [...goods,...searchGoods,...fumoGoods];
const byId = new Map(allGoods.map((item) => [item.id,item]));
const keyFor = (id, variant) => `${id}:${variant}`;
const asset = (name) => window.HAIGOU_IMAGES?.[name] ?? `assets/${name}.jpg`;
const previewPath = (file) => 'assets/previews/' + file.replace(/\.(png|jpeg)$/i,'.jpg');
const productPhoto = (item) => item.photo ? (window.HAIGOU_PREVIEWS?.[item.photo] ?? previewPath(item.photo)) : asset(item.id);
const originalPhoto = (item) => window.HAIGOU_SEARCH_IMAGES?.[item.photo] ?? 'assets/' + item.photo;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

const dataKey = 'haigou-market-beta-v1';
let state = {favorites:[],cart:[],orders:[],coupon:'none'};
try {
  const saved = JSON.parse(localStorage.getItem(dataKey));
  if (saved && Array.isArray(saved.cart) && Array.isArray(saved.orders) && Array.isArray(saved.favorites)) state = saved;
} catch { /* 浏览器存储受限时仍可在本次页面中购物。 */ }

let category = '';
let query = '';
let mode = 'all';
let slide = 0;
let noticeTimer;
const modal = $('#modal');
const modalBody = $('#modal-body');

function persist() {
  try { localStorage.setItem(dataKey, JSON.stringify(state)); } catch { /* 当前页面内保留进度。 */ }
  $('#cart-count').textContent = state.cart.reduce((count, row) => count + row.quantity, 0);
  const coupon = $('#coupon-button');
  coupon.disabled = state.coupon !== 'none';
  coupon.textContent = {none:'立即领取',active:'已领取',used:'已使用'}[state.coupon];
}

function status(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function setSlide(index) {
  slide = index;
  const item = campaigns[slide];
  $('#hero').style.backgroundImage = `url("${asset(item.image)}")`;
  $('#campaign').textContent = item.label;
  $('#hero-title').textContent = item.title;
  $('#hero-desc').textContent = item.description;
  $('#hero-link').textContent = item.button;
  $('#hero-link').dataset.cat = item.category;
  $('#hero-controls').innerHTML = campaigns.map((entry, i) => `<button class="slide ${i === slide ? 'active' : ''}" data-slide="${i}" aria-label="${entry.title}" aria-pressed="${i === slide}"></button>`).join('');
}

let oceanTimer;

function renderOcean() {
  const scene = document.createElement('figure');
  scene.className = 'ocean-scene';
  const photo = document.createElement('img');
  photo.alt = '蓝色海面和天空';
  photo.src = window.HAIGOU_ART?.ocean ?? previewPath('ocean.jpeg');
  const surface = document.createElement('canvas');
  surface.className = 'ocean-flesh';
  surface.width = 105;
  surface.height = 33;
  surface.setAttribute('aria-hidden','true');
  scene.append(photo,surface);
  $('#products').replaceChildren(scene);

  const tissue = new Image();
  tissue.onload = () => surface.getContext('2d').drawImage(tissue,0,0,surface.width,surface.height);
  tissue.src = window.HAIGOU_ART?.membrane ?? 'assets/membrane.jpeg';

  function startClock() {
    if (!scene.isConnected) return;
    oceanTimer = window.setTimeout(() => {
      scene.classList.add('ocean-changed');
      photo.alt = '海面变成了模糊的马赛克血肉组织';
    },10000);
  }
  photo.decode().then(startClock,startClock);
}

function renderCatalog() {
  clearTimeout(oceanTimer);
  const showOcean = query === '海洋' && mode === 'all' && !category;
  $('#catalog').toggleAttribute('data-ocean-result',showOcean);
  const tabs = [['','全部'], ...taxonomy.slice(0, 5).map(([name]) => [name,name]), [taxonomy[5][0],taxonomy[5][0]]];
  if (category && !tabs.some(([value]) => value === category)) tabs.push([category,category]);
  $('#tabs').innerHTML = tabs.map(([value,label]) => `<button class="${category === value ? 'active' : ''}" data-filter="${value}" aria-pressed="${category === value}">${label}</button>`).join('');
  for (const button of document.querySelectorAll('.cat')) button.classList.toggle('active', button.dataset.cat === category);
  for (const button of document.querySelectorAll('.nav-links button')) {
    const active = (button.dataset.action === 'home' && mode === 'all' && !category && !query) ||
      (button.dataset.mode && button.dataset.mode === mode) || (button.dataset.cat && button.dataset.cat === category);
    button.classList.toggle('current', Boolean(active));
  }
  $('#catalog-title').textContent = query ? `“${query}” 的搜索结果` :
    ({favorites:'我的收藏', deals:'今日特价',new:'新品上架'}[mode] ?? (category || '为你推荐'));

  if (showOcean) {
    renderOcean();
    return;
  }

  if (mode === 'all' && query.toLowerCase().replace(/\s+/g,' ') === 'untrodden by human traces') {
    $('#products').innerHTML = '<p class="empty">恭喜，目前的线索已完全调查完毕</p>';
    return;
  }
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const curated = mode === 'all' ? searchResults.get(query.toLowerCase().replace(/\s+/g,' ')) : undefined;
  const catalog = curated ? curated.map((id) => byId.get(id)) : mode === 'favorites' ? allGoods : goods;
  const filtered = catalog.filter((item) =>
    (!category || item.category === category) &&
    (mode !== 'favorites' || state.favorites.includes(item.id)) &&
    (mode !== 'deals' || item.tag === '今日特价') &&
    (mode !== 'new' || item.tag === '新品') &&
    (curated || words.every((word) => `${item.name} ${item.category} ${item.store} ${item.description}`.toLowerCase().includes(word)))
  );
  const sort = $('#sort').value;
  if (sort === 'up') filtered.sort((a,b) => a.price - b.price);
  if (sort === 'down') filtered.sort((a,b) => b.price - a.price);
  if (sort === 'sales') filtered.sort((a,b) => b.sold - a.sold);

  $('#products').innerHTML = filtered.length ? filtered.map((item,index) => {
    const saved = state.favorites.includes(item.id);
    return `<article class="product">
      <button class="product-link" data-product="${item.id}">
        <span class="product-media${item.photo === null ? ' empty-photo' : ''}">${item.photo === null ? '' : `<img class="product-photo${item.containPhoto ? ' contain-photo' : ''}" src="${productPhoto(item)}" alt="" ${!item.photo && index >= 5 ? 'loading="lazy"' : ''}>`}</span>
        <span class="product-info"><span class="product-name">${item.name}</span>
        <span class="tagline">${item.tag ? `<span class="tag">${item.tag}</span>` : ''}<span>${item.delivery}</span></span>
        <span class="price-line"><span class="price"><small>¥</small>${price(item.price)}</span>${item.old === null ? '' : `<span class="old">¥${price(item.old)}</span>`}${item.sold === null ? '' : `<span class="sales">已售 ${item.sold}</span>`}</span>
        ${item.store ? '<span class="store">' + item.store + '</span>' : ''}</span>
      </button>
      <button class="favorite ${saved ? 'saved' : ''}" data-favorite="${item.id}" aria-label="收藏 ${item.name}" aria-pressed="${saved}">${icon('heart')}</button>
    </article>`;
  }).join('') : `<div class="empty"><p>${mode === 'favorites' && !category ? '收藏夹还是空的。' : '没有找到符合条件的商品。'}</p><button class="secondary" data-action="home">逛全部商品</button></div>`;
  if (mode === 'all' && query === '诺亚方舟') {
    $('#products').insertAdjacentHTML('afterbegin','<div class="beta-merchant-hit"><span><strong>诺亚方舟</strong><small>商家</small></span><a href="#merchant">进入店铺</a></div>');
  }
}

function browse({nextCategory='',nextMode='all',term='',scroll=true}={}) {
  category = nextCategory;
  mode = nextMode;
  query = term.trim();
  $('#search').value = query;
  $('#sort').value = 'default';
  renderCatalog();
  if (scroll) $('#catalog').scrollIntoView({block:'start'});
  else window.scrollTo(0,0);
}

function openModal(title, content) {
  $('#modal-title').textContent = title;
  modalBody.innerHTML = content;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function showProduct(id) {
  const item = byId.get(id);
  openModal('商品详情', `<article class="detail${item.photo === null ? ' detail-without-photo' : ''}">
    ${item.photo === null ? '' : `<img class="${item.containPhoto ? 'contain-photo' : ''}" src="${productPhoto(item)}" alt="${item.name}">`}
    <div>${item.store ? '<span class="store">' + item.store + '</span>' : ''}<h3>${item.name}</h3>
      <p>${item.description}</p>
      ${item.photo?.endsWith('.png') ? `<a class="original-photo-link" href="${originalPhoto(item)}" target="_blank" rel="noopener">查看原图</a>` : ''}
      <span class="price"><small>¥</small>${price(item.price)}</span> ${item.old === null ? '' : `<span class="old">¥${price(item.old)}</span>`}
      <p>${item.delivery}${item.sold === null ? '' : ` · 已售 ${item.sold} 件`}</p>
      <form id="detail-form" data-id="${id}">
        <label>规格 <select name="variant">${item.variants.map((label,i) => `<option value="${i}">${label}</option>`).join('')}</select></label>
        <label>数量 <input name="quantity" type="number" min="1" max="99" value="1" required></label>
        <div class="actions"><button class="primary" type="submit" value="cart">加入购物车</button><button class="secondary" type="submit" value="buy">立即购买</button></div>
        <div class="actions" id="detail-notice" role="status"></div>
      </form>
    </div>
  </article>`);
}

function getSubtotal(rows) {
  return rows.reduce((sum,row) => sum + byId.get(row.id).price * row.quantity,0);
}

function showCart() {
  const rows = state.cart;
  if (!rows.length) {
    openModal('购物车', '<div class="empty"><p>购物车还是空的。</p><button class="primary" data-action="close">继续逛逛</button></div>');
    return;
  }
  openModal('购物车', rows.map((row) => {
    const item = byId.get(row.id);
    const key = keyFor(row.id,row.variant);
    return `<div class="cart-row">
      <input type="checkbox" data-select="${key}" aria-label="选择 ${item.name}" ${row.selected ? 'checked' : ''}>
      ${item.photo === null ? '<span class="cart-empty-photo" aria-hidden="true"></span>' : `<img src="${productPhoto(item)}" alt="">`}
      <div><strong>${item.name}</strong><small>${item.variants[row.variant]} · ¥${price(item.price)}</small></div>
      <div><div class="stepper">
        <button data-step="-1" data-key="${key}" aria-label="减少数量" ${row.quantity <= 1 ? 'disabled' : ''}>−</button>
        <output>${row.quantity}</output><button data-step="1" data-key="${key}" aria-label="增加数量" ${row.quantity >= 99 ? 'disabled' : ''}>+</button>
      </div><button class="remove" data-remove="${key}">移除</button></div>
    </div>`;
  }).join('') + '<div class="cart-total"><label><input type="checkbox" id="select-all"> 全选</label><span id="cart-summary"></span><button class="primary" id="cart-checkout" data-action="checkout">去结算</button></div>');
  updateCartTotal();
}

function updateCartTotal() {
  const selected = state.cart.filter((row) => row.selected);
  const allSelected = $('#select-all');
  allSelected.checked = selected.length === state.cart.length;
  allSelected.indeterminate = selected.length > 0 && selected.length < state.cart.length;
  $('#cart-checkout').disabled = !selected.length;
  $('#cart-summary').innerHTML = `已选 ${selected.reduce((sum,row) => sum + row.quantity,0)} 件 · 商品合计 <strong>¥${amount(getSubtotal(selected))}</strong>`;
}

let pending = null;

function showCheckout(rows, fromCart) {
  if (!rows.length) return;
  pending = {rows,fromCart};
  const subtotal = getSubtotal(rows);
  const discount = subtotal >= 19900 && state.coupon === 'active' ? 2000 : 0;
  openModal('确认订单', `<form class="checkout" id="checkout-form">
    <label class="address">收货人 <input name="recipient" value="海购用户" maxlength="30" required></label>
    <label class="address">收货地址 <input name="address" value="海购驿站" maxlength="100" required></label>
    <ul>${rows.map((row) => {
      const item = byId.get(row.id);
      return `<li>${item.name} · ${item.variants[row.variant]} × ${row.quantity}</li>`;
    }).join('')}</ul>
    <p>商品金额 ¥${amount(subtotal)} · 运费 ¥0.00</p>
    <p>${discount ? '已抵扣新人券 ¥20.00' : state.coupon === 'active' ? '新人券满 ¥199.00 可用' : '暂无可用优惠券'}</p>
    <div class="cart-total"><strong>应付 ¥${amount(subtotal - discount)}</strong><button type="submit" class="primary">确认支付</button></div>
  </form>`);
}

function showOrders(message='') {
  const content = state.orders.map((order) => `<article class="order">
    <div class="order-head"><strong>订单 ${order.number}</strong><span class="order-status">已支付</span></div>
    <p>${new Date(order.time).toLocaleString('zh-CN',{hour12:false})}</p>
    ${order.rows.map((row) => `<p>${byId.get(row.id).name} · ${byId.get(row.id).variants[row.variant]} × ${row.quantity}</p>`).join('')}
    <p>收货信息 · ${escapeHtml(order.recipient === '海购体验用户' ? '海购用户' : order.recipient)}，${escapeHtml(order.address === '虚拟收货地址 · 海购体验站' ? '海购驿站' : order.address)}</p>
    <strong>实付 ¥${amount(order.total)}${order.discount ? ' · 已用新人券' : ''}</strong>
    </article>`).join('');
  openModal('我的订单', (message ? `<p class="dialog-notice" role="status">${message}</p>` : '') + (content || '<div class="empty">还没有订单。</div>'));
}

// Retry only failed image requests from this site's own asset folder.
const retriedPhotos = new WeakSet();
const assetRoot = new URL('assets/',document.baseURI);
document.addEventListener('error',(event) => {
  const photo = event.target;
  if (!(photo instanceof HTMLImageElement) || retriedPhotos.has(photo) || !photo.src) return;
  const url = new URL(photo.src);
  if (url.origin !== assetRoot.origin || !url.pathname.startsWith(assetRoot.pathname)) return;
  retriedPhotos.add(photo);
  url.searchParams.set('retry','1');
  photo.src = url.href;
},true);

$('#search-form').addEventListener('submit',(event) => {
  event.preventDefault();
  browse({term:$('#search').value});
});

$('#sort').addEventListener('change',renderCatalog);

modal.addEventListener('close',() => { pending = null; });
modal.addEventListener('click',(event) => {
  if (event.target === modal) {
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
  }
});

modalBody.addEventListener('change',(event) => {
  const control = event.target;
  if (control.id === 'select-all') {
    for (const row of state.cart) row.selected = control.checked;
    for (const box of modalBody.querySelectorAll('[data-select]')) box.checked = control.checked;
  } else if (control.dataset.select) {
    const row = state.cart.find((entry) => keyFor(entry.id,entry.variant) === control.dataset.select);
    row.selected = control.checked;
  } else return;
  persist();
  updateCartTotal();
});

modalBody.addEventListener('submit',(event) => {
  event.preventDefault();
  const form = event.target;
  const fields = new FormData(form);
  if (form.id === 'detail-form') {
    const {id} = form.dataset;
    const variant = Number(fields.get('variant'));
    const quantity = Number(fields.get('quantity'));
    const row = {id,variant,quantity,selected:true};
    if (event.submitter.value === 'buy') {
      showCheckout([row],false);
      return;
    }
    const existing = state.cart.find((entry) => entry.id === id && entry.variant === variant);
    if (existing) {
      if (existing.quantity + quantity > 99) {
        $('#detail-notice').textContent = '同一规格最多可加入 99 件。';
        return;
      }
      existing.quantity += quantity;
      existing.selected = true;
    } else state.cart.push(row);
    persist();
    $('#detail-notice').innerHTML = '<span class="dialog-notice">已加入购物车</span><button type="button" class="secondary" data-action="cart">查看购物车</button>';
    return;
  }

  if (form.id !== 'checkout-form' || !pending) return;
  const recipient = fields.get('recipient').trim();
  const address = fields.get('address').trim();
  if (!recipient || !address) {
    const input = form.elements.namedItem(recipient ? 'address' : 'recipient');
    input.value = '';
    input.reportValidity();
    return;
  }
  const {rows,fromCart} = pending;
  const subtotal = getSubtotal(rows);
  const discount = subtotal >= 19900 && state.coupon === 'active' ? 2000 : 0;
  const time = Date.now();
  state.orders.unshift({number:`HG${time}${state.orders.length}`,time,rows:rows.map((row) => ({...row})),recipient,address,total:subtotal-discount,discount});
  if (discount) state.coupon = 'used';
  if (fromCart) state.cart = state.cart.filter((row) => !rows.includes(row));
  pending = null;
  persist();
  showOrders('支付成功，订单已生成。');
});

document.addEventListener('click',(event) => {
  const button = event.target.closest('button,a[data-action]');
  if (!button) return;
  const data = button.dataset;
  if (data.slide !== undefined) {
    setSlide(Number(data.slide));
    $('#hero-controls').children[slide].focus();
  }
  if (data.cat) browse({nextCategory:data.cat});
  if (data.query) browse({term:data.query});
  if (data.mode) browse({nextMode:data.mode});
  if (data.filter !== undefined) {
    browse({nextCategory:data.filter,nextMode:mode,term:query});
    [...$('#tabs').children].find((tab) => tab.dataset.filter === data.filter)?.focus({preventScroll:true});
  }
  if (data.product) showProduct(data.product);
  if (data.favorite) {
    const id = data.favorite;
    const saved = state.favorites.includes(id);
    state.favorites = saved ? state.favorites.filter((entry) => entry !== id) : [...state.favorites,id];
    persist();
    if (mode === 'favorites') {
      renderCatalog();
      ($('#products .favorite') ?? $('#products button'))?.focus({preventScroll:true});
    } else {
      button.classList.toggle('saved',!saved);
      button.setAttribute('aria-pressed',String(!saved));
    }
    status(saved ? '已取消收藏' : '已加入收藏夹');
  }
  if (data.step || data.remove) {
    const key = data.key ?? data.remove;
    const row = state.cart.find((entry) => keyFor(entry.id,entry.variant) === key);
    if (data.remove) state.cart = state.cart.filter((entry) => entry !== row);
    else row.quantity += Number(data.step);
    persist();
    showCart();
    if (data.step) modalBody.querySelector(`[data-key="${key}"][data-step="${data.step}"]:enabled`)?.focus();
  }

  switch (data.action) {
    case 'home':
      event.preventDefault();
      browse({scroll:false});
      break;
    case 'categories': {
      const panel = $('#categories');
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded',String(!panel.hidden));
      break;
    }
    case 'coupon':
      if (state.coupon === 'none') {
        state.coupon = 'active';
        persist();
        status('领取成功，满 ¥199 自动抵扣 ¥20');
      }
      break;
    case 'favorites': browse({nextMode:'favorites'}); break;
    case 'cart': showCart(); break;
    case 'orders': showOrders(); break;
    case 'checkout': showCheckout(state.cart.filter((row) => row.selected),true); break;
    case 'close': modal.close(); break;
    case 'help':
      openModal('购物帮助','<div class="help"><p><strong>找商品</strong> · 搜索商品名称或店铺，也可从首页分类筛选。</p><p><strong>领券下单</strong> · 新人券满 ¥199 自动抵扣 ¥20。购物车可勾选要结算的商品。</p><p><strong>查看订单</strong> · 支付后可在「我的订单」查看商品和金额。</p><p>收藏、购物车和订单保存在当前浏览器。</p></div>');
      break;
  }
});

for (const target of document.querySelectorAll('[data-icon]')) target.outerHTML = icon(target.dataset.icon);
$('#categories').innerHTML = taxonomy.map(([name,detail,symbol]) =>
  `<button class="cat" data-cat="${name}">${icon(symbol)}<strong>${name}</strong><small>${detail}</small>${icon('chevron')}</button>`
).join('');
setSlide(0);
persist();
renderCatalog();
