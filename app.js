'use strict';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hero = $('.hero');
const infoDialog = $('#infoDialog');
const panel = $('#panel');
const siteHeader = $('#siteHeader');

const catalog = [
  {
    id: 'imperial',
    still: 'blue',
    kicker: 'عطور فالي · أو دو بارفان ٢٠٠ مل',
    name: 'إمبريال فالي',
    split: ['إمبريال', 'فالي'],
    line: 'انتعاش البرغموت يلتقي بدفء العود والجلد.',
    desc: 'برغموت · عود · جلد',
    notes: [
      'دافانا، برغموت إيطالي، فلفل وردي',
      'عنبر أبيض، إكليل الجبل الأفريقي، عود',
      'مسك، جلد، نجيل الهند الهايتي'
    ],
    price: 5200
  },
  {
    id: 'hudson',
    still: 'gold',
    kicker: 'عطور فالي · أو دو بارفان ٢٠٠ مل',
    name: 'هدسون فالي',
    split: ['هدسون', 'فالي'],
    line: 'ورد وياسمين على قاعدة من العنبر وخشب الأرز.',
    desc: 'ورد · ياسمين · عنبر',
    notes: [
      'عنب أسود، برغموت، ورد دمشقي',
      'خشب الغاياك، ياسمين، باتشولي',
      'عنبر دافئ، خشب الأرز، مسك'
    ],
    price: 4950
  },
  {
    id: 'luna',
    still: 'red',
    kicker: 'عطور فالي · أو دو بارفان ٢٠٠ مل',
    name: 'لا لونا',
    split: ['لا', 'لونا'],
    line: 'خيوط البخور تمرّ بين حلاوة التوت ودفء الصندل.',
    desc: 'بخور · توت · صندل',
    notes: [
      'بخور شرقي، توت أحمر، مشمش',
      'لمسة سكر، خشب الصندل، خشب الغاياك',
      'باتشولي، حبوب التونكا، عنبر'
    ],
    price: 5100
  }
];

const layerNames = ['مقدّمة العطر', 'قلب العطر', 'قاعدة العطر'];
const quiz = [
  ['أيّ بداية تفضّل لعطرك؟', 'حمضيات وفلفل وردي', 'ورد وعنب أسود', 'توت وبخور'],
  ['أيّ نفحة تفضّل في قلب العطر؟', 'عود وإكليل الجبل', 'ياسمين وباتشولي', 'صندل ولمسة سكّر'],
  ['أيّ أثر تحب أن يبقى؟', 'جلد ومسك', 'عنبر وخشب الأرز', 'تونكا وباتشولي']
];
const arabicDigits = ['٠١', '٠٢', '٠٣'];
const formatEGP = n => window.GissahStore ? window.GissahStore.formatEGP(n) : `${n} ج.م`;

let index = 0;
let activeLayer = 0;
let view = '';
let answers = [];
let toastTimer;
let favourites = new Set();
try {
  favourites = new Set(JSON.parse(localStorage.getItem('gissah-valley') || '[]').filter(i => catalog[i]));
} catch {}
window.getFavSet = () => favourites;

const img = p => `assets/${p.id}.webp`;
const mini = i => `<span aria-hidden="true" class="mini" data-bottle="${i}"><span class="glass"></span></span>`;
const ingredient = (row, col) => `<span class="ingredient" aria-hidden="true" style="--x:${col * 50}%;--y:${row * 50}%"></span>`;
const flask = i => `<div class="flask" data-bottle="${i}"><div class="nozzle"></div><div class="phial"><div class="glass"></div></div><div class="lid"><div class="glass"></div></div></div>`;

function toast(message) {
  const el = $('.toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
}

function refreshHearts() {
  $$('[data-save]').forEach(button => {
    const id = Number(button.dataset.save);
    if (!catalog[id]) return;
    const on = favourites.has(id);
    button.setAttribute('aria-pressed', on);
    button.setAttribute('aria-label', `${on ? 'أزل من المفضّلة' : 'أضف للمفضّلة'} · ${catalog[id].name}`);
  });
  const count = $('#count');
  if (count) {
    count.textContent = favourites.size;
    count.hidden = !favourites.size;
  }
}

function save(i) {
  if (favourites.has(i)) favourites.delete(i);
  else favourites.add(i);
  try { localStorage.setItem('gissah-valley', JSON.stringify([...favourites])); } catch {}
  if (!infoDialog.open) toast(favourites.has(i) ? 'أُضيف إلى المفضّلة' : 'أُزيل من المفضّلة');
  if (infoDialog.open && view === 'saved') {
    showResults();
    ($('#results button') || $('.dismiss'))?.focus();
  }
  refreshHearts();
}

const screenEl = $('.screen');
const rig = $('.carrier');
const actor = $('.actor');
const spray = $('#spray');
const scenery = $('.scenery');
const clamp = gsap.utils.clamp(0, 1);
const narrow = matchMedia('(max-aspect-ratio: 1/1), (max-width: 700px) and (orientation:portrait)');

let width = 1280;
let height = 720;
let travel = 1;
let scrollTarget = 0;
let progress = 0;
let moving = false;
let isHome = true;
let reveal;
let burst;
let timer;
let intro;

function composeTitle(i) {
  const split = catalog[i].split;
  const right = $('.word.right');
  const left = $('.word.left');
  if (right) right.innerHTML = `<div class="line">${split[0]}</div>`;
  if (left) left.innerHTML = `<div class="line">${split[1]}</div>`;
}

function pulse() {
  if (burst?.isActive() || !isHome) return;
  intro?.progress(1);
  reveal?.progress(1);
  rig.classList.add('active');
  const lid = $('.actor .lid');
  const pump = $('.actor .nozzle');
  if (!lid) return;
  if (reduced.matches) {
    lid.hidden = !lid.hidden;
    spray.setAttribute('aria-pressed', lid.hidden);
    return;
  }
  spray.setAttribute('aria-pressed', 'true');
  burst = gsap.timeline({
    onComplete: () => {
      spray.setAttribute('aria-pressed', 'false');
      rig.classList.remove('active');
    }
  })
    .to('.press', { autoAlpha: 0, duration: .16 }, 0)
    .to(lid, { xPercent: -58, yPercent: -8, rotation: -26, duration: .5, ease: 'power3.out' }, 0)
    .to(lid, { xPercent: -98, yPercent: 0, rotation: -38, duration: 1.12, ease: 'sine.inOut' }, .48)
    .to(pump, { yPercent: 19, duration: .11, repeat: 1, yoyo: true }, .44)
    .call(() => {
      const r = pump.getBoundingClientRect();
      window.puff?.(r.x + r.width * .79, r.y + r.height * .39, index);
    }, [], .5)
    .to(lid, { xPercent: 0, yPercent: -12, rotation: 0, duration: .6, ease: 'power3.inOut' }, 1.64)
    .to(lid, { yPercent: 0, duration: .3, ease: 'back.out(1.9)' }, 2.24)
    .to('.press', { autoAlpha: 1, duration: .36 }, 2.4);
}

function stopPulse() {
  burst?.kill();
  rig.classList.remove('active');
  spray?.setAttribute('aria-pressed', 'false');
  gsap.set('.press', { clearProps: 'visibility,opacity' });
  if ($('.actor .lid')) {
    $('.actor .lid').hidden = false;
    gsap.set('.actor .lid,.actor .nozzle', { clearProps: 'transform' });
  }
}

function updateLayer(number, force = false) {
  if (activeLayer === number && !force) return;
  activeLayer = number;
  $$('.layer button').forEach((button, i) => {
    button.setAttribute('aria-expanded', i === number);
    const noteEl = $('#note' + i);
    const pinEl = $('#pin' + i);
    if (noteEl) noteEl.setAttribute('aria-hidden', i !== number);
    if (pinEl) pinEl.setAttribute('aria-pressed', i === number);
  });
}

function updateChapterUI(ch) {
  $$('.chapter-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === ch);
  });
  const scrollLbl = $('#scrollLabel');
  if (scrollLbl) {
    scrollLbl.textContent = ch < 2 ? 'مرّر لتقليب العطر التالي' : ch === 2 ? 'مرّر لاستكشاف المكوّنات' : 'مرّر لدخول المتجر';
  }
}

function setProduct(number, animate = true) {
  const old = index;
  index = (number + 3) % 3;
  const sign = index === (old + 1) % 3 ? 1 : -1;
  const product = catalog[index];
  const motion = animate && !reduced.matches && old !== index;

  reveal?.progress(1).kill();
  intro?.progress(1).kill();
  stopPulse();

  document.body.dataset.perfume = index;
  const heroFav = $('.hero .favorite');
  if (heroFav) heroFav.dataset.save = index;
  $('#counter').textContent = arabicDigits[index];
  $('.page-line').style.setProperty('--shift', index * 100 + '%');

  $$('[data-slide]').forEach((btn, i) => {
    btn.setAttribute('aria-pressed', i === index);
    btn.setAttribute('aria-label', catalog[i].name);
    btn.title = catalog[i].name;
  });
  $$('.editorial-switch button').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });

  $('h1').textContent = $('#currentName').textContent = product.name;
  $('#heroKicker').textContent = product.kicker;
  $('#tagline').textContent = product.line;
  $('#heroPrice').textContent = formatEGP(product.price);
  $('#editorialPrice').textContent = `${formatEGP(product.price)} · ٢٠٠ مل`;
  composeTitle(index);

  const prev = actor.firstElementChild;
  actor.insertAdjacentHTML('beforeend', flask(index));
  const next = actor.lastElementChild;
  const landscapes = $$('.landscape');
  landscapes.forEach((im, i) => im.classList.toggle('current', i === index));

  if (motion && prev) {
    const incoming = landscapes[index];
    const outgoing = landscapes[old];
    const edge = sign > 0 ? 0 : 100;
    reveal = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => {
        prev.remove();
        gsap.set(landscapes, { clearProps: 'transform,clipPath,opacity,zIndex' });
      }
    });
    reveal
      .set(outgoing, { opacity: 1, zIndex: 1 }, 0)
      .set(incoming, { zIndex: 2 }, 0)
      .fromTo(incoming,
        { clipPath: `circle(0% at ${edge}% 78%)`, scale: 1.16 },
        { clipPath: `circle(155% at ${edge}% 78%)`, scale: 1, duration: 1.05 }, 0)
      .to(outgoing, { scale: 1.08, duration: .85 }, 0)
      .to(prev, { xPercent: -170 * sign, yPercent: 16, rotation: -30 * sign, scale: .58, opacity: 0, duration: .52 }, 0)
      .fromTo(next,
        { xPercent: 150 * sign, yPercent: -24, scale: .74, rotation: 30 * sign, opacity: 0 },
        { xPercent: 0, yPercent: 0, scale: 1, rotation: 0, opacity: 1, duration: .82, ease: 'power3.out' }, .2)
      .fromTo('.letters .line',
        { yPercent: 48 * sign, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: .62, ease: 'power3.out', stagger: .08 }, .12)
      .fromTo('.changing',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: .58, ease: 'power3.out' }, .24);
  } else {
    prev?.remove();
  }

  $('#material').src = `assets/${product.still}-scene.webp`;
  $('#layersList').innerHTML = product.notes.map((note, i) => `
    <div class="layer">
      <button type="button" data-layer="${i}" aria-controls="note${i}">${layerNames[i]}</button>
      <div id="note${i}"><p>${note}</p></div>
    </div>`).join('');
  $('#spots').innerHTML = product.notes.map((_, i) => `
    <button type="button" class="spot" id="pin${i}" data-layer="${i}" aria-label="${layerNames[i]}" aria-controls="note${i}">${ingredient(index, i)}</button>`).join('');
  updateLayer(activeLayer, true);
  refreshHearts();
  window.atmosphere?.select(index);
}

// التنقّل السلس بين مراحل التمرير (العطور الثلاثة + طبقات المكوّنات)
function goChapter(ch) {
  const stops = [0.06, 0.36, 0.62, 0.94];
  const target = stops[Math.max(0, Math.min(3, ch))];
  window.scrollTo({
    top: Math.round(target * travel),
    behavior: reduced.matches ? 'instant' : 'smooth'
  });
}

function goLayer(i) {
  const offset = [0.86, 0.93, 0.99][i] ?? 0.9;
  window.scrollTo({
    top: Math.round(offset * travel),
    behavior: reduced.matches ? 'instant' : 'smooth'
  });
}

function buildShowcaseSections() {
  $('.selectors').innerHTML = catalog.map((p, i) =>
    `<button type="button" data-slide="${i}">${mini(i)}</button>`
  ).join('');
  $('.editorial-switch').innerHTML = catalog.map((p, i) =>
    `<button type="button" data-editorial-perfume="${i}" class="${i === 0 ? 'active' : ''}">${p.name}</button>`
  ).join('');
  $('.products').innerHTML = catalog.map((p, i) => `
    <article class="product">
      <div class="portal"><img alt="${p.name}" loading="lazy" src="assets/${p.id}-scene.webp"></div>
      <button type="button" data-choose="${i}" class="choose">
        <h3>${p.name}</h3>
        <span class="desc">${p.desc} · ${formatEGP(p.price)}</span>
        <span class="action"><span><span class="cta">شاهد العطر</span></span></span>
      </button>
      <button type="button" class="icon-btn favorite" data-save="${i}" aria-label="أضف للمفضّلة"><svg><use href="#heart"/></svg></button>
    </article>`).join('');
  const ornament = '<svg><use href="#flower"/></svg>';
  $('.ticker').innerHTML = (`<span class="ribbon">مجموعة فالي ${ornament} عطور فاخرة بأسعار مصرية ${ornament}</span>`).repeat(5);
  $('.rosette').innerHTML = Array.from({ length: 17 }, (_, i) =>
    `<svg style="--angle:${i * 5}deg;--scale:${1 - i * .04}"><use href="#flower"/></svg>`
  ).join('');
}

function normalize(str) {
  return str.toLowerCase().normalize('NFKD').replace(/[\u0640\u064b-\u065f\s-]/g, '').replace(/ى/g, 'ي');
}

function showResults(query = '') {
  const keys = normalize(query);
  const all = window.GissahStore ? window.GissahStore.PRODUCTS : [];
  if (view === 'saved') {
    const html = catalog.map((p, i) => {
      if (!favourites.has(i)) return '';
      return `<div class="row">
        <button type="button" class="row-link" data-choose="${i}">
          <img src="${img(p)}" alt="">
          <span><strong>${p.name}</strong><small>${p.desc} · ${formatEGP(p.price)}</small></span>
        </button>
        <button type="button" class="icon-btn favorite" data-save="${i}" aria-label="إزالة"><svg><use href="#heart"/></svg></button>
      </div>`;
    }).join('');
    $('#results').innerHTML = html || `<p>لم تحفظ أي عطر بعد. اضغط على القلب بجانب العطر لحفظه هنا.</p><a class="cta" href="#shop" data-close>تصفّح المتجر</a>`;
    refreshHearts();
    return;
  }

  const results = all.filter(p => {
    if (!keys) return true;
    return [p.name, p.desc, p.categoryLabel, ...p.notes].some(txt => normalize(txt).includes(keys));
  }).map(p => `
    <div class="row">
      <button type="button" class="row-link" data-search-pdp="${p.id}">
        <img src="${p.image}" alt="" referrerpolicy="no-referrer">
        <span><strong>${p.name}</strong><small>${p.desc} · ابتداءً من ${formatEGP(p.sizes[0].price)}</small></span>
      </button>
    </div>`).join('');

  $('#results').innerHTML = results || `<p>لم نجد عطراً بهذا الاسم أو المكوّن. جرّب «عود» أو «ورد» أو «مسك».</p>`;
}

function renderQuiz(animate = true) {
  const step = answers.length;
  const box = $('#quiz');
  $('#marks').innerHTML = quiz.map((_, i) => `<i class="${i <= step ? 'done' : ''}"></i>`).join('');
  if (step === 3) {
    const winner = answers.find(i => answers.filter(n => n === i).length > 1) ?? answers[2];
    const p = catalog[winner];
    box.innerHTML = `
      <div class="match">
        ${mini(winner)}
        <h2 id="quizTitle" tabindex="-1">اختيارنا لك · ${p.name}</h2>
        <p>${p.line}</p>
        <div class="match-price tabular">${formatEGP(p.price)} · ٢٠٠ مل</div>
        <div class="match-actions">
          <button type="button" class="cta" data-quiz-add="${p.id}">أضف إلى السلة</button>
          <button type="button" class="cta-outline" data-choose="${winner}">شاهد العطر</button>
        </div>
        <button type="button" class="text-link" data-retry>أعد الاختبار</button>
      </div>`;
  } else {
    const [question, ...options] = quiz[step];
    box.innerHTML = `
      <h2 id="quizTitle" tabindex="-1">${question}</h2>
      <div class="choices">
        ${options.map((o, i) => `
          <button type="button" class="option" data-answer="${i}">
            <span class="dish">${ingredient(i, step)}</span>
            <span>${o}</span>
          </button>`).join('')}
      </div>
      ${step ? '<button type="button" class="text-link" data-back>السابق</button>' : ''}`;
  }
  if (animate && !reduced.matches) {
    gsap.from('#quizTitle,.option,.match .mini', { opacity: 0, y: 24, duration: .55, ease: 'power3.out', stagger: .06 });
  }
}

function openPanel(name) {
  view = name;
  if (name === 'story') {
    panel.innerHTML = `
      <svg class="mark"><use href="#flower"/></svg>
      <h2 id="panelTitle" tabindex="-1">من الكويت إلى مصر، بدأت قِصّة</h2>
      <p>وُلدت دار قِصّة للعطور في عام ٢٠١٩ لتروي حكاية كل لحظة عبر نفحات تبقى في الذاكرة. نقدّم اليوم مجموعة فالي وإصدارات العود والعنبر والمسك ومعطّرات الجسم والشعر بأسعار الجنيه المصري مع شحن سريع لجميع محافظات مصر وخيارات دفع محلية مرنة.</p>
      <a class="cta" href="#shop" data-close>تسوّق المجموعة الآن</a>`;
  } else if (name === 'orders') {
    panel.innerHTML = `
      <h2 id="panelTitle" tabindex="-1">طلباتي السابقة</h2>
      ${window.GissahStore ? window.GissahStore.renderOrdersHTML() : ''}`;
  } else if (name === 'menu') {
    panel.innerHTML = `
      <h2 id="panelTitle" tabindex="-1">القائمة</h2>
      <a class="menu-link" href="#home" data-close>الرئيسية وعرض التمرير</a>
      <a class="menu-link" href="#shop" data-close>المتجر (الأسعار بالجنيه)</a>
      <a class="menu-link" href="#finder" data-close>اختر عطرك</a>
      <button type="button" class="menu-link" data-open="saved">المفضّلة</button>
      <button type="button" class="menu-link" data-open="orders">طلباتي السابقة</button>
      <button type="button" class="menu-link" data-open="story">قصّتنا</button>`;
  } else {
    panel.innerHTML = `
      <h2 id="panelTitle" tabindex="-1">${name === 'search' ? 'ابحث عن عطر' : 'المفضّلة'}</h2>
      ${name === 'search' ? '<input id="query" type="search" autocomplete="off" placeholder="اكتب اسم العطر أو مكوّنه (عود، ورد، مسك...)">' : ''}
      <div id="results" aria-live="polite"></div>`;
    showResults();
    if (name === 'search') $('#query')?.addEventListener('input', e => showResults(e.target.value));
  }
  if (!infoDialog.open) infoDialog.showModal();
  infoDialog.scrollTop = 0;
  ($('#query') || $('#panelTitle'))?.focus({ preventScroll: true });
}

// ==========================================================================
// Scroll Engine: 0→0.25 Imperial | 0.25→0.50 Hudson | 0.50→0.72 La Luna | 0.72→1.00 Notes
// ==========================================================================
const glide = gsap.parseEase('power2.inOut');
const leftWord = $('.word.left');
const rightWord = $('.word.right');
const notes = $('#notes');
const world = $('.world');
const titleCopy = $('.hero-copy');
const picker = $('.picker');
const scrollCue = $('.scroll');
const shadow = $('.shadow');
const waves = $('.waves');
const press = $('.press');
const noteCopy = $('.note-copy');
const guide = $('.guide');
const material = $('#material');
const progressBar = $('.progress');
const spots = $('#spots').children;
const collection = $('#collection');
const rosette = $('.rosette');

let portrait = false;
let orbitR = 200;
let collectionY = 0;
let finderY = 0;

function measure() {
  width = screenEl.clientWidth;
  height = screenEl.clientHeight;
  travel = Math.max(1, $('#home').offsetHeight - height);
  portrait = narrow.matches;
  orbitR = $('.orbit').offsetWidth / 2;
  collectionY = collection.offsetTop;
  finderY = $('#finder').offsetTop;
  scrollTarget = progress = clamp(scrollY / travel);
  draw(progress);
  updateHeaderSurface();
  below();
}

function updateHeaderSurface() {
  // الهيدر يصبح فاتحاً وواضحاً عندما نكون في قسم المكوّنات أو المتجر
  const inEditorial = progress > 0.78 && scrollY < $('#shop').offsetTop;
  const pastJourney = scrollY >= $('#shop').offsetTop - 72;
  siteHeader?.classList.toggle('scrolled', inEditorial || pastJourney);
}

function draw(p) {
  // التبديل التلقائي بين العطور الثلاثة أثناء التمرير (scroll flipping)
  if (p < 0.74) {
    const desired = p < 0.25 ? 0 : p < 0.5 ? 1 : 2;
    if (desired !== index) {
      setProduct(desired, true);
    }
    updateChapterUI(desired);
  } else {
    updateChapterUI(3);
  }

  // من 0.72 إلى 0.86 يتم الانتقال السلس من المشهد إلى لوحة المكوّنات
  const linear = clamp((p - 0.72) / 0.14);
  const ease = reduced.matches ? +(linear > 0.5) : glide(linear);

  screenEl.classList.toggle('detail', ease === 1);
  screenEl.classList.toggle('cover', ease === 0);

  const homeNow = linear < 0.5;
  if (isHome !== homeNow) {
    isHome = homeNow;
    hero.inert = !isHome;
    notes.inert = isHome;
    spray.disabled = !isHome;
    spray.style.pointerEvents = isHome ? 'auto' : 'none';
    if (!isHome) {
      stopPulse();
      resetPointer();
    }
  }

  const middle = portrait ? -0.09 : 0.015;
  const segment = clamp((p - 0.86) / 0.14) * 2;
  const step = Math.round(segment);
  const position = reduced.matches ? step : Math.floor(segment) + glide(segment % 1);
  const entry = reduced.matches ? ease : clamp(linear * 1.25 - 0.25);
  const turn = position * 120;
  const flying = reduced.matches ? 0 : Math.sin(linear * Math.PI);
  const rollAngle = [-14, 11, -8][step];
  const angle = reduced.matches ? rollAngle : -14 + 22 * Math.sin(position * Math.PI / 2) + 3 * position;
  const targetScale = portrait ? 0.68 : 0.94;

  // حركة دوران خفيفة وممتعة أثناء تقليب العطور بالتمرير
  const gentleRoll = Math.sin(p * Math.PI * 6) * 2.2 * (1 - ease);
  rig.style.transform =
    `translate3d(${(-0.22 * width * ease * (portrait ? 0 : 1))}px,${((middle * ease - 0.05 * flying) * height)}px,0) ` +
    `rotate(${angle * ease - 16 * flying + gentleRoll}deg) ` +
    `scale(${1 + ease * (targetScale - 1) + flying * 0.18})`;

  hero.style.transform = `translate3d(0,${-100 * ease}%,0)`;
  world.style.transform = `translate3d(0,${62 * ease}%,0) scale(${1 + ease * 0.14})`;
  const peel = reduced.matches ? ease : linear;
  if (leftWord) leftWord.style.transform = `translate3d(${-104 * peel}%,0,0)`;
  if (rightWord) rightWord.style.transform = `translate3d(${104 * peel}%,0,0)`;

  titleCopy.style.opacity = picker.style.opacity = scrollCue.style.opacity = 1 - clamp(ease * 2.1);
  shadow.style.opacity = 1 - clamp(peel * 3.2);
  waves.style.opacity = index === 1 ? 0 : 1 - clamp(peel * 3.2);
  press.style.opacity = 1 - clamp(peel * 4);
  titleCopy.style.transform = `translate3d(0,${peel * 80}%,0)`;
  picker.style.transform = `translate3d(0,${peel * 56}%,0)`;

  noteCopy.style.translate = `0 ${(1 - ease) * 14}%`;
  noteCopy.style.opacity = clamp((ease - 0.13) * 1.55);
  guide.style.transform = `scale(${0.2 + 0.8 * entry}) rotate(${turn}deg)`;
  material.style.transform = `scale(1.38) translateY(${(1 - position) * 12}%)`;
  progressBar.style.transform = `scaleX(${p})`;

  for (let n = 0; n < 3; n++) {
    if (!spots[n]) continue;
    const a = ((n * 120) - turn + 172 + (1 - entry) * 72) * Math.PI / 180;
    const dist = orbitR * (0.28 + 0.72 * entry);
    spots[n].style.transform =
      `translate3d(${dist * Math.cos(a)}px,${dist * Math.sin(a)}px,0) ` +
      `rotate(${(1 - entry) * 135 - (position - n) * 12}deg) scale(${entry})`;
  }
  updateLayer(step);
}

function below() {
  screenEl.classList.toggle('rest', scrollY > collectionY);
  if (reduced.matches) return;
  const top = collectionY - scrollY;
  if (top < height + 80 && top > -height) {
    const revealAt = clamp((height - top) / height);
    $('.ticker')?.style.setProperty('--offset', (0.25 * width * revealAt) + 'px');
  }
  if (finderY < scrollY + height) {
    const q = clamp((scrollY + height - finderY) / height);
    rosette.style.transform = `rotate(${q * 68}deg)`;
  }
}

function settle() {
  const delta = scrollTarget - progress;
  if (Math.abs(delta) < 0.0005 || reduced.matches) {
    progress = scrollTarget;
    gsap.ticker.remove(settle);
    moving = false;
  } else {
    progress += delta * (1 - Math.pow(0.78, Math.min(3, gsap.ticker.deltaRatio(60))));
  }
  draw(progress);
  updateHeaderSurface();
}

function scrollPage() {
  scrollTarget = clamp(scrollY / travel);
  if (!moving && progress !== scrollTarget) {
    moving = true;
    gsap.ticker.add(settle);
  }
  updateHeaderSurface();
  below();
}

// ==========================================================================
// Pointer Parallax & Swipe
// ==========================================================================
let drag;
let ignoreClick = false;
const tiltX = gsap.quickTo('.tilt', 'x', { duration: .75, ease: 'power3.out' });
const tiltY = gsap.quickTo('.tilt', 'y', { duration: .75, ease: 'power3.out' });
const roll = gsap.quickTo('.tilt', 'rotation', { duration: .8, ease: 'power3.out' });
const sky = gsap.quickTo(scenery, 'x', { duration: 1, ease: 'power2.out' });
const typeX = gsap.quickTo('.letters', 'x', { duration: 1.1, ease: 'power2.out' });
function resetPointer() { roll(0); tiltX(0); tiltY(0); sky(0); typeX(0); }

screenEl.addEventListener('pointerdown', e => {
  if (!isHome || !e.isPrimary || e.button !== 0 || (e.target.closest('button,a') && !spray.contains(e.target))) return;
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
  ignoreClick = false;
  if (!spray.contains(e.target)) screenEl.setPointerCapture(e.pointerId);
});
screenEl.addEventListener('pointermove', e => {
  if (reduced.matches || !isHome) return;
  if (drag && drag.id === e.pointerId) {
    const n = Math.tanh((e.clientX - drag.x) / 230);
    gsap.set(actor, { x: n * width * 0.1, rotation: n * 14 });
    typeX(-n * width * 0.04);
    return;
  }
  if (e.pointerType === 'mouse') {
    const n = e.clientX / width - 0.5;
    tiltX(n * width * 0.045);
    tiltY((e.clientY / height - 0.5) * 18);
    roll(n * 11);
    sky(-n * width * 0.025);
    typeX(-n * width * 0.035);
  }
}, { passive: true });
function drop() {
  drag = null;
  gsap.to(actor, { x: 0, rotation: 0, duration: .6, ease: 'power3.out', overwrite: 'auto' });
  resetPointer();
}
screenEl.addEventListener('pointerup', e => {
  if (!drag || drag.id !== e.pointerId) return;
  const x = e.clientX - drag.x;
  const y = e.clientY - drag.y;
  ignoreClick = Math.abs(x) > 16 || Math.abs(y) > 16;
  if (Math.abs(x) > 36 && Math.abs(x) > Math.abs(y) * 1.3) {
    goChapter((index + (x < 0 ? 1 : -1) + 3) % 3);
  }
  drop();
});
screenEl.addEventListener('pointercancel', drop);
screenEl.addEventListener('pointerleave', () => { if (!drag) resetPointer(); });
spray.addEventListener('click', e => { if (!ignoreClick || e.detail === 0) pulse(); });

// ==========================================================================
// Event Delegation
// ==========================================================================
document.addEventListener('click', event => {
  const btn = event.target.closest('button, a');
  if (!btn) return;
  const d = btn.dataset;

  if ('close' in d) infoDialog.close();
  if ('open' in d) openPanel(d.open);
  else if ('save' in d) save(Number(d.save));
  else if ('layer' in d) goLayer(Number(d.layer));
  else if ('slide' in d) goChapter(Number(d.slide));
  else if ('chapter' in d) goChapter(Number(d.chapter));
  else if ('editorialPerfume' in d) setProduct(Number(d.editorialPerfume), false);
  else if ('choose' in d) {
    if (infoDialog.open) infoDialog.close();
    goChapter(Number(d.choose));
  } else if ('searchPdp' in d) {
    infoDialog.close();
    window.GissahStore?.renderPDP(d.searchPdp);
  } else if ('quizAdd' in d) {
    window.GissahStore?.addToCart(d.quizAdd, null, 1, true);
  } else if (btn.id === 'heroBuy' || btn.id === 'editorialAdd') {
    window.GissahStore?.addToCart(catalog[index].id, 2, 1, true);
  } else if (btn.id === 'scrollNext') {
    if (progress < 0.25) goChapter(1);
    else if (progress < 0.5) goChapter(2);
    else if (progress < 0.74) goChapter(3);
    else $('#shop')?.scrollIntoView({ behavior: 'smooth' });
  } else if ('answer' in d || 'back' in d || 'retry' in d) {
    if ('retry' in d) answers = [];
    else if ('back' in d) answers.pop();
    else answers.push(Number(d.answer));
    renderQuiz();
  }
});

infoDialog?.addEventListener('click', ev => {
  if (ev.target !== infoDialog) return;
  const r = infoDialog.getBoundingClientRect();
  if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) infoDialog.close();
});

$('#sound')?.addEventListener('click', async function () {
  const requested = this.getAttribute('aria-pressed') !== 'true';
  const on = await window.atmosphere?.toggle(index);
  this.setAttribute('aria-pressed', !!on);
  $('#soundText').textContent = on ? 'كتم الصوت' : 'تشغيل الصوت';
  if (requested && !on) toast('تعذّر تشغيل الصوت');
});

document.addEventListener('keydown', e => {
  if (infoDialog.open || $('#pdpDialog')?.open || $('#checkoutDialog')?.open || !$('#cartDrawer')?.hidden) return;
  if (!isHome || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); goChapter((index + 1) % 3); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); goChapter((index + 2) % 3); }
});

window.addEventListener('scroll', scrollPage, { passive: true });
window.addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(measure, 80);
});
reduced.addEventListener('change', measure);
document.fonts.ready.then(measure);

// Boot
buildShowcaseSections();
setProduct(0, false);
renderQuiz(false);
window.GissahStore?.init();
measure();

if (!reduced.matches && scrollY === 0) {
  rig.classList.add('active');
  intro = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => rig.classList.remove('active') })
    .from(scenery, { scale: 1.18, duration: 2 }, 0)
    .from('.letters .line', { opacity: 0, yPercent: 42, duration: .85, stagger: .08 }, .08)
    .from('.flask', { yPercent: 48, scale: .48, rotation: -22, opacity: 0, duration: 1.15 }, .1)
    .from('.lid', { xPercent: 25, yPercent: -20, rotation: 18, duration: .75, ease: 'power3.inOut' }, .4)
    .from('.changing,.actions,.selectors button,.chapter-strip,.scroll,.press', { opacity: 0, y: 18, duration: .62, stagger: .05, clearProps: 'opacity,transform' }, .72);
}
