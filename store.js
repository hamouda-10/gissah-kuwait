/* ==========================================================================
   قِصّة للعطور — متجر الجنيه المصري ومنطق السلة والدفع المحلي
   ========================================================================== */
'use strict';

window.GissahStore = (() => {
  const FREE_SHIPPING_THRESHOLD = 5000;
  const COD_FEE = 35;

  const CURRENCY_FMT = new Intl.NumberFormat('ar-EG', {
    maximumFractionDigits: 0
  });
  const formatEGP = amount => `${CURRENCY_FMT.format(Math.round(amount))} ج.م`;

  const CATEGORIES = [
    { id: 'all', label: 'الكل' },
    { id: 'valley', label: 'عطور فالي' },
    { id: 'oud', label: 'العود والعنبر' },
    { id: 'mist', label: 'معطّرات' },
    { id: 'gifts', label: 'مجموعات الهدايا' }
  ];

  // مجموعة واسعة من منتجات العطور الفاخرة من نفس العائلة بأسعار الجنيه المصري
  const PRODUCTS = [
    {
      id: 'imperial',
      featured: true,
      category: 'valley',
      categoryLabel: 'مجموعة فالي · أو دو بارفان',
      name: 'إمبريال فالي',
      tagline: 'انتعاش البرغموت يلتقي بدفء العود والجلد.',
      desc: 'برغموت · عود · جلد',
      image: 'assets/imperial-scene.webp',
      altImage: 'assets/imperial.webp',
      notes: [
        'دافانا، برغموت إيطالي، فلفل وردي',
        'عنبر أبيض، إكليل الجبل الأفريقي، عود',
        'مسك، جلد، نجيل الهند الهايتي'
      ],
      sizes: [
        { label: '٥٠ مل', ml: 50, price: 2450 },
        { label: '١٠٠ مل', ml: 100, price: 3750 },
        { label: '٢٠٠ مل', ml: 200, price: 5200 }
      ],
      defaultSize: 2,
      sceneIndex: 0,
      stock: 'متوفر',
      origin: 'مستوحى من الكويت · شحن من القاهرة'
    },
    {
      id: 'hudson',
      featured: true,
      category: 'valley',
      categoryLabel: 'مجموعة فالي · أو دو بارفان',
      name: 'هدسون فالي',
      tagline: 'ورد وياسمين على قاعدة من العنبر وخشب الأرز.',
      desc: 'ورد · ياسمين · عنبر',
      image: 'assets/hudson-scene.webp',
      altImage: 'assets/hudson.webp',
      notes: [
        'عنب أسود، برغموت، ورد دمشقي',
        'خشب الغاياك، ياسمين، باتشولي',
        'عنبر دافئ، خشب الأرز، مسك'
      ],
      sizes: [
        { label: '٥٠ مل', ml: 50, price: 2350 },
        { label: '١٠٠ مل', ml: 100, price: 3600 },
        { label: '٢٠٠ مل', ml: 200, price: 4950 }
      ],
      defaultSize: 2,
      sceneIndex: 1,
      stock: 'متوفر',
      origin: 'مستوحى من الكويت · شحن من القاهرة'
    },
    {
      id: 'luna',
      featured: true,
      category: 'valley',
      categoryLabel: 'مجموعة فالي · أو دو بارفان',
      name: 'لا لونا',
      tagline: 'خيوط البخور تمرّ بين حلاوة التوت ودفء الصندل.',
      desc: 'بخور · توت · صندل',
      image: 'assets/luna-scene.webp',
      altImage: 'assets/luna.webp',
      notes: [
        'بخور شرقي، توت أحمر، مشمش',
        'لمسة سكر، خشب الصندل، خشب الغاياك',
        'باتشولي، حبوب التونكا، عنبر'
      ],
      sizes: [
        { label: '٥٠ مل', ml: 50, price: 2400 },
        { label: '١٠٠ مل', ml: 100, price: 3650 },
        { label: '٢٠٠ مل', ml: 200, price: 5100 }
      ],
      defaultSize: 2,
      sceneIndex: 2,
      stock: 'متوفر',
      origin: 'مستوحى من الكويت · شحن من القاهرة'
    },
    {
      id: 'emerald-oud',
      featured: true,
      category: 'oud',
      categoryLabel: 'إصدار خاص · عود طبيعي',
      name: 'عود الزمرد الملكي',
      tagline: 'عود كمبودي معتّق ممزوج بالزعفران الأخضر والجلود الفاخرة.',
      desc: 'عود كمبودي · زعفران · جلد',
      image: 'src/assets/images/royal_oud_bottle_1798580625477.jpg',
      altImage: 'assets/blue-scene.webp',
      notes: [
        'زعفران إيراني، هيل أخضر، برغموت',
        'عود كمبودي، ورد طائفي، لبان',
        'جلد مدبوغ، عنبر داكن، مسك أسود'
      ],
      sizes: [
        { label: '٥٠ مل', ml: 50, price: 2950 },
        { label: '١٠٠ مل', ml: 100, price: 4400 },
        { label: '٢٠٠ مل', ml: 200, price: 6200 }
      ],
      defaultSize: 1,
      stock: 'إصدار محدود',
      origin: 'تركيز إكسير ٣٠٪'
    },
    {
      id: 'obsidian-amber',
      featured: true,
      category: 'oud',
      categoryLabel: 'إصدار المساء · عنبر مركز',
      name: 'أوبسيديان والعنبر',
      tagline: 'عنبر محروق مع خشب الصندل المدخّن والفانيليا الداكنة.',
      desc: 'عنبر داكن · فانيليا · بخور',
      image: 'src/assets/images/amber_noir_bottle_1798580627212.jpg',
      altImage: 'assets/gold-scene.webp',
      notes: [
        'فلفل أسود، برتقال مرّ، قرفة دافئة',
        'عنبر أسود، بخور عُماني، لابدانوم',
        'فانيليا مدغشقر، خشب الأرز، عود ناعم'
      ],
      sizes: [
        { label: '٥٠ مل', ml: 50, price: 2750 },
        { label: '١٠٠ مل', ml: 100, price: 4100 },
        { label: '٢٠٠ مل', ml: 200, price: 5800 }
      ],
      defaultSize: 1,
      stock: 'متوفر',
      origin: 'تركيز أو دو بارفان مركز'
    },
    {
      id: 'aura-musk',
      featured: true,
      category: 'oud',
      categoryLabel: 'مجموعة النقاء · مسك أبيض',
      name: 'مسك أورا المخملي',
      tagline: 'مسك أبيض ناعم مع زهرة السوسن وخشب الكشمير الدافئ.',
      desc: 'مسك أبيض · سوسن · كشمير',
      image: 'src/assets/images/velvet_musk_bottle_1798580626764.jpg',
      altImage: 'assets/blue-scene.webp',
      notes: [
        'كمثرى بيضاء، يوسفي ناعم، ألدهيدات',
        'زهرة السوسن، ياسمين أبيض، فانيليا خفيفة',
        'مسك مخملي، خشب الكشمير، أمبروكسان'
      ],
      sizes: [
        { label: '٥٠ مل', ml: 50, price: 2150 },
        { label: '١٠٠ مل', ml: 100, price: 3250 }
      ],
      defaultSize: 1,
      stock: 'متوفر',
      origin: 'ثبات عالٍ طوال اليوم'
    },
    {
      id: 'discovery-set',
      featured: true,
      category: 'gifts',
      categoryLabel: 'مجموعة هدايا · ٣ زجاجات',
      name: 'صندوق الاكتشاف الفاخر',
      tagline: 'مجموعة مخملية فاخرة تضم ثلاث زجاجات بحجم ٥٠ مل من أبرز إصدارات فالي.',
      desc: 'إمبريال · هدسون · لا لونا',
      image: 'src/assets/images/valley_gift_set_1798580628058.jpg',
      altImage: 'assets/imperial-scene.webp',
      notes: [
        'إمبريال فالي ٥٠ مل — برغموت وعود وجلد',
        'هدسون فالي ٥٠ مل — ورد وياسمين وعنبر',
        'لا لونا ٥٠ مل — بخور وتوت وصندل'
      ],
      sizes: [
        { label: '٣ × ٥٠ مل', ml: 150, price: 5950, compareAt: 7200 },
        { label: '٣ × ١٠٠ مل', ml: 300, price: 9400, compareAt: 11000 }
      ],
      defaultSize: 0,
      stock: 'الأكثر مبيعاً للهدايا',
      origin: 'يأتي مع كيس هدايا وبطاقة إهداء'
    },
    {
      id: 'mist-duo',
      featured: false,
      category: 'mist',
      categoryLabel: 'ثنائي عناية · معطّر جسم وشعر',
      name: 'ثنائي إيترنا للجسم والشعر',
      tagline: 'تركيبة خفيفة غنية بالفيتامينات تمنح شعرك وجسمك ثباتاً منعشاً.',
      desc: 'معطّر جسم ١٠٠ مل · معطّر شعر ٥٠ مل',
      image: 'src/assets/images/valley_mist_duo_1798580627047.jpg',
      altImage: 'assets/gold-scene.webp',
      notes: [
        'معطّر الجسم الأزرق — برغموت بارد ومسك أبيض',
        'معطّر الشعر الذهبي — عنبر ناعم وزهر البرتقال',
        'خالي من الكحول الضار للشعر'
      ],
      sizes: [
        { label: 'الثنائي الكامل', ml: 150, price: 1850, compareAt: 2250 },
        { label: 'معطّر جسم فقط', ml: 100, price: 1150 },
        { label: 'معطّر شعر فقط', ml: 50, price: 890 }
      ],
      defaultSize: 0,
      stock: 'متوفر',
      origin: 'مناسب للاستخدام اليومي'
    },
    {
      id: 'imperial-elixir',
      featured: false,
      category: 'valley',
      categoryLabel: 'مجموعة فالي · نسخة السفر',
      name: 'إمبريال فالي — إكسير السفر',
      tagline: 'نفس توقيع إمبريال فالي بتركيز أعلى وزجاجة أنيقة ترافقك في السفر.',
      desc: 'برغموت مركز · عود · مسك',
      image: 'assets/blue-scene.webp',
      altImage: 'assets/imperial.webp',
      notes: [
        'برغموت صقلي، فلفل وردي، دافانا',
        'عود معتّق، عنبر أبيض، إكليل الجبل',
        'جلد ناعم، مسك صافي، نجيل الهند'
      ],
      sizes: [
        { label: '٣٠ مل', ml: 30, price: 1650 },
        { label: '٥٠ مل', ml: 50, price: 2650 }
      ],
      defaultSize: 0,
      stock: 'متوفر',
      origin: 'مناسب لحقيبة اليد والسفر'
    },
    {
      id: 'hudson-reserve',
      featured: false,
      category: 'mist',
      categoryLabel: 'مجموعة فالي · معطّر مفارش وغرف',
      name: 'هدسون فالي — معطّر الأجواء',
      tagline: 'عبير الورد والعنبر الفاخر لإضفاء لمسة فندقية راقية على منزلك.',
      desc: 'ورد · عنبر · أخشاب دافئة',
      image: 'assets/gold-scene.webp',
      altImage: 'assets/hudson.webp',
      notes: [
        'برغموت ناعم، بتلات ورد طازجة',
        'ياسمين، أخشاب الغاياك، لمسة عنبر',
        'مسك نظيف وأرز أبيض'
      ],
      sizes: [
        { label: '٢٥٠ مل', ml: 250, price: 1450 },
        { label: '٥٠٠ مل', ml: 500, price: 2350 }
      ],
      defaultSize: 0,
      stock: 'متوفر',
      origin: 'آمن على الأقمشة والمفروشات'
    },
    {
      id: 'luna-soir',
      featured: false,
      category: 'gifts',
      categoryLabel: 'إصدار خاص · طقم سهرة',
      name: 'لا لونا — إصدار المساء',
      tagline: 'نفحات البخور والتوت الدافئ في زجاجة احتفالية مثالية للسهرات.',
      desc: 'بخور · توت داكن · تونكا',
      image: 'assets/red-scene.webp',
      altImage: 'assets/luna.webp',
      notes: [
        'توت داكن، مشمش مجفف، بخور فاخر',
        'صندل هندي، خشب الغاياك، لمسة كراميل',
        'تونكا، باتشولي، عنبر مخملي'
      ],
      sizes: [
        { label: '١٠٠ مل', ml: 100, price: 3850 },
        { label: '١٠٠ مل + تغليف هدية', ml: 100, price: 4150, compareAt: 4450 }
      ],
      defaultSize: 0,
      stock: 'متوفر',
      origin: 'شامل شريط إهداء ذهبي'
    }
  ];

  const GOVERNORATES = [
    { name: 'القاهرة', fee: 60 },
    { name: 'الجيزة', fee: 60 },
    { name: 'الإسكندرية', fee: 75 },
    { name: 'القليوبية', fee: 70 },
    { name: 'الشرقية', fee: 85 },
    { name: 'الدقهلية', fee: 85 },
    { name: 'الغربية', fee: 85 },
    { name: 'المنوفية', fee: 85 },
    { name: 'البحيرة', fee: 85 },
    { name: 'دمياط', fee: 85 },
    { name: 'بورسعيد', fee: 85 },
    { name: 'الإسماعيلية', fee: 85 },
    { name: 'السويس', fee: 85 },
    { name: 'كفر الشيخ', fee: 85 },
    { name: 'الفيوم', fee: 95 },
    { name: 'بني سويف', fee: 95 },
    { name: 'المنيا', fee: 105 },
    { name: 'أسيوط', fee: 105 },
    { name: 'سوهاج', fee: 110 },
    { name: 'قنا', fee: 110 },
    { name: 'الأقصر', fee: 115 },
    { name: 'أسوان', fee: 120 },
    { name: 'البحر الأحمر (الغردقة)', fee: 115 },
    { name: 'مطروح / الساحل الشمالي', fee: 105 },
    { name: 'جنوب سيناء (شرم الشيخ)', fee: 120 }
  ];

  const PAYMENT_METHODS = [
    {
      id: 'card',
      label: 'بطاقة بنكية (فيزا / ماستركارد / ميزة)',
      sub: 'دفع إلكتروني فوري وآمن بالجنيه المصري',
      icon: 'card'
    },
    {
      id: 'wallet',
      label: 'فودافون كاش والمحافظ الإلكترونية',
      sub: 'فودافون كاش · أورانج · اتصالات · WE Pay',
      icon: 'phone'
    },
    {
      id: 'instapay',
      label: 'إنستا باي (InstaPay)',
      sub: 'تحويل لحظي مباشر من حسابك البنكي',
      icon: 'wallet'
    },
    {
      id: 'fawry',
      label: 'فوري (Fawry Pay)',
      sub: 'ادفع بكود مرجعي عبر أقرب فرع أو تطبيق فوري',
      icon: 'shield'
    },
    {
      id: 'installments',
      label: 'التقسيط بدون فوائد (فاليو / سهولة / سمبل)',
      sub: 'قسّم طلبك على ٣ أو ٦ أو ١٢ شهراً بالجنيه المصري',
      icon: 'card'
    },
    {
      id: 'cod',
      label: 'الدفع عند الاستلام',
      sub: `ادفع نقداً للمندوب عند استلام العطر (+${CURRENCY_FMT.format(COD_FEE)} ج.م أو مجاني فوق ٥٬٠٠٠ ج.م)`,
      icon: 'truck'
    }
  ];

  const PROMO_CODES = {
    GISSAH10: { type: 'percent', value: 10, min: 0, label: 'خصم ١٠٪ على إجمالي المنتجات' },
    EGYPT250: { type: 'fixed', value: 250, min: 3000, label: 'خصم ٢٥٠ ج.م للطلبات فوق ٣٬٠٠٠ ج.م' },
    WELCOME: { type: 'shipping', value: 0, min: 0, label: 'شحن مجاني على طلبك' }
  };

  // الحالة الداخلية المحفوظة في localStorage
  let cart = [];
  let orders = [];
  let activePromo = null;
  let activeCategory = 'all';
  let activeSort = 'featured';
  const selectedSizes = {};
  PRODUCTS.forEach(p => { selectedSizes[p.id] = p.defaultSize; });

  let checkoutStep = 1;
  let checkoutData = {
    name: '',
    phone: '',
    governorate: 'القاهرة',
    address: '',
    notes: '',
    paymentMethod: 'card',
    walletProvider: 'فودافون كاش',
    walletNumber: '',
    instapayHandle: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
    installmentProvider: 'ValU (فاليو)',
    installmentMonths: 6,
    fawryRef: ''
  };
  let lastOrder = null;

  try {
    cart = JSON.parse(localStorage.getItem('gissah-cart-eg') || '[]').filter(item =>
      PRODUCTS.some(p => p.id === item.productId)
    );
    orders = JSON.parse(localStorage.getItem('gissah-orders-eg') || '[]');
  } catch {}

  const persistCart = () => {
    try { localStorage.setItem('gissah-cart-eg', JSON.stringify(cart)); } catch {}
  };
  const persistOrders = () => {
    try { localStorage.setItem('gissah-orders-eg', JSON.stringify(orders)); } catch {}
  };

  const getProduct = id => PRODUCTS.find(p => p.id === id);
  const getVariant = (product, sizeIdx) => product.sizes[sizeIdx] || product.sizes[0];
  const cartCount = () => cart.reduce((sum, item) => sum + item.qty, 0);

  function calculateTotals(governorateName = checkoutData.governorate, paymentMethod = checkoutData.paymentMethod) {
    const subtotal = cart.reduce((sum, item) => {
      const p = getProduct(item.productId);
      const v = getVariant(p, item.sizeIndex);
      return sum + v.price * item.qty;
    }, 0);

    let discount = 0;
    let freeShipPromo = false;
    if (activePromo && PROMO_CODES[activePromo]) {
      const rule = PROMO_CODES[activePromo];
      if (subtotal >= rule.min) {
        if (rule.type === 'percent') discount = Math.round(subtotal * (rule.value / 100));
        else if (rule.type === 'fixed') discount = rule.value;
        else if (rule.type === 'shipping') freeShipPromo = true;
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const gov = GOVERNORATES.find(g => g.name === governororateName) || GOVERNORATES[0];
    const isFreeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD || freeShipPromo || subtotal === 0;
    const shipping = isFreeShipping ? 0 : gov.fee;
    const codFee = paymentMethod === 'cod' && afterDiscount < FREE_SHIPPING_THRESHOLD && subtotal > 0 ? COD_FEE : 0;
    const total = afterDiscount + shipping + codFee;

    return { subtotal, discount, afterDiscount, shipping, isFreeShipping, codFee, total, remainingForFree: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount) };
  }

  const notify = msg => {
    const toastEl = document.querySelector('.toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(notify._t);
    notify._t = setTimeout(() => toastEl.classList.remove('on'), 2400);
  };

  const escapeHtml = str => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function updateCartBadges() {
    const count = cartCount();
    const badge = document.getElementById('cartCount');
    if (badge) {
      badge.textContent = count > 99 ? '99+' : CURRENCY_FMT.format(count);
      badge.hidden = count === 0;
    }
  }

  function addToCart(productId, sizeIndex = null, qty = 1, openDrawer = false) {
    const product = getProduct(productId);
    if (!product) return;
    const chosenSize = sizeIndex === null ? (selectedSizes[productId] ?? product.defaultSize) : sizeIndex;
    const existing = cart.find(i => i.productId === productId && i.sizeIndex === chosenSize);
    if (existing) existing.qty = Math.min(20, existing.qty + qty);
    else cart.push({ productId, sizeIndex: chosenSize, qty: Math.min(20, qty) });

    persistCart();
    updateCartBadges();
    renderCart();
    const variant = getVariant(product, chosenSize);
    notify(`أُضيف «${product.name} (${variant.label})» إلى السلة`);
    if (openDrawer) openCartDrawer();
  }

  function changeQty(productId, sizeIndex, delta) {
    const idx = cart.findIndex(i => i.productId === productId && i.sizeIndex === sizeIndex);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    persistCart();
    updateCartBadges();
    renderCart();
  }

  function removeItem(productId, sizeIndex) {
    cart = cart.filter(i => !(i.productId === productId && i.sizeIndex === sizeIndex));
    persistCart();
    updateCartBadges();
    renderCart();
  }

  function applyPromoCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) return;
    const rule = PROMO_CODES[code];
    if (!rule) {
      notify('كود الخصم غير صحيح. جرّب GISSAH10 أو EGYPT250 أو WELCOME');
      return;
    }
    const { subtotal } = calculateTotals();
    if (subtotal < rule.min) {
      notify(`هذا الكود متاح للطلبات فوق ${formatEGP(rule.min)}`);
      return;
    }
    activePromo = code;
    notify(`تم تفعيل الكود: ${rule.label}`);
    renderCart();
  }

  function clearPromoCode() {
    activePromo = null;
    renderCart();
  }

  function renderCategoryFilters() {
    const el = document.getElementById('categoryFilters');
    if (!el) return;
    el.innerHTML = CATEGORIES.map(cat => {
      const count = cat.id === 'all'
        ? PRODUCTS.length
        : PRODUCTS.filter(p => p.category === cat.id).length;
      return `<button type="button" role="tab" aria-selected="${activeCategory === cat.id}"
        class="filter-tab${activeCategory === cat.id ? ' active' : ''}"
        data-category="${cat.id}">${cat.label} <span class="tab-count tabular">${CURRENCY_FMT.format(count)}</span></button>`;
    }).join('');
  }

  function getFilteredProducts() {
    let list = activeCategory === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter(p => p.category === activeCategory);
    if (activeSort === 'price-asc') {
      list.sort((a, b) => getVariant(a, selectedSizes[a.id]).price - getVariant(b, selectedSizes[b.id]).price);
    } else if (activeSort === 'price-desc') {
      list.sort((a, b) => getVariant(b, selectedSizes[b.id]).price - getVariant(a, selectedSizes[a.id]).price);
    } else if (activeSort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    }
    return list;
  }

  function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    const list = getFilteredProducts();
    const favSet = window.getFavSet ? window.getFavSet() : new Set();

    grid.innerHTML = list.map(p => {
      const sIdx = selectedSizes[p.id] ?? p.defaultSize;
      const v = getVariant(p, sIdx);
      const isFav = typeof p.sceneIndex === 'number' && favSet.has(p.sceneIndex);
      return `
        <article class="shop-card" data-product-card="${p.id}">
          <div class="card-media">
            <button type="button" class="card-image-btn" data-pdp="${p.id}" aria-label="عرض تفاصيل ${escapeHtml(p.name)}">
              <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" referrerpolicy="no-referrer">
              <span class="card-quick-hint">عرض التفاصيل</span>
            </button>
            ${typeof p.sceneIndex === 'number'
              ? `<button type="button" class="card-fav favorite" data-save="${p.sceneIndex}" aria-pressed="${isFav}" aria-label="أضف ${escapeHtml(p.name)} للمفضّلة"><svg><use href="#heart"/></svg></button>`
              : ''}
          </div>
          <div class="card-body">
            <div class="card-meta">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.stock)}</div>
            <h3 class="card-title"><button type="button" data-pdp="${p.id}">${escapeHtml(p.name)}</button></h3>
            <p class="card-notes">${escapeHtml(p.desc)}</p>
            <div class="size-row" role="group" aria-label="اختر حجم ${escapeHtml(p.name)}">
              ${p.sizes.map((size, idx) => `
                <button type="button" class="size-btn${idx === sIdx ? ' active' : ''}"
                  data-pick-size="${p.id}" data-size-idx="${idx}" aria-pressed="${idx === sIdx}">
                  ${escapeHtml(size.label)}
                </button>
              `).join('')}
            </div>
            <div class="card-footer">
              <div class="price-block">
                <strong class="card-price tabular">${formatEGP(v.price)}</strong>
                ${v.compareAt ? `<del class="card-compare tabular">${formatEGP(v.compareAt)}</del>` : ''}
              </div>
              <button type="button" class="card-add-btn" data-add-cart="${p.id}" data-size-idx="${sIdx}">
                <svg><use href="#bag"/></svg>
                <span>أضف للسلة</span>
              </button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function renderPDP(productId, selectedIdx = null) {
    const p = getProduct(productId);
    const dlg = document.getElementById('pdpDialog');
    const content = document.getElementById('pdpContent');
    if (!p || !dlg || !content) return;

    const sIdx = selectedIdx === null ? (selectedSizes[p.id] ?? p.defaultSize) : selectedIdx;
    selectedSizes[p.id] = sIdx;
    const v = getVariant(p, sIdx);
    const gallery = [p.image, p.altImage].filter(Boolean);

    content.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main-img">
            <img id="pdpMainPhoto" src="${gallery[0]}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer">
          </div>
          ${gallery.length > 1 ? `
            <div class="pdp-thumbs">
              ${gallery.map((src, i) => `
                <button type="button" class="pdp-thumb${i === 0 ? ' active' : ''}" data-pdp-photo="${src}" aria-label="صورة ${i + 1}">
                  <img src="${src}" alt="" referrerpolicy="no-referrer">
                </button>
              `).join('')}
            </div>` : ''}
        </div>
        <div class="pdp-info">
          <div class="card-meta">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.stock)}</div>
          <h2 id="pdpTitle">${escapeHtml(p.name)}</h2>
          <p class="pdp-tagline">${escapeHtml(p.tagline)}</p>
          <div class="pdp-price-line">
            <strong class="pdp-price tabular">${formatEGP(v.price)}</strong>
            ${v.compareAt ? `<del class="card-compare tabular">${formatEGP(v.compareAt)}</del>` : ''}
            <span class="pdp-tax">شامل الضريبة</span>
          </div>

          <div class="pdp-field">
            <div class="pdp-field-label">اختر الحجم</div>
            <div class="size-row size-row-lg">
              ${p.sizes.map((size, idx) => `
                <button type="button" class="size-btn${idx === sIdx ? ' active' : ''}"
                  data-pdp-size="${p.id}" data-size-idx="${idx}" aria-pressed="${idx === sIdx}">
                  ${escapeHtml(size.label)} · ${formatEGP(size.price)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-notes-box">
            <div class="pdp-field-label">هرم العطر ومكوّناته</div>
            <ul>
              <li><strong>المقدّمة:</strong> ${escapeHtml(p.notes[0])}</li>
              <li><strong>القلب:</strong> ${escapeHtml(p.notes[1])}</li>
              <li><strong>القاعدة:</strong> ${escapeHtml(p.notes[2])}</li>
            </ul>
          </div>

          <div class="pdp-actions">
            <button type="button" class="btn-primary-dark" data-pdp-add="${p.id}" data-size-idx="${sIdx}">
              <svg><use href="#bag"/></svg>
              <span>أضف إلى السلة — ${formatEGP(v.price)}</span>
            </button>
            <button type="button" class="btn-secondary-dark" data-pdp-buy="${p.id}" data-size-idx="${sIdx}">
              اشترِ الآن
            </button>
          </div>

          <div class="pdp-perks">
            <span>${escapeHtml(p.origin)}</span>
            <span aria-hidden="true">·</span>
            <span>تقسيط متاح بدون فوائد (${formatEGP(Math.ceil(v.price / 6))} / شهر عبر فاليو)</span>
          </div>
        </div>
      </div>`;

    if (!dlg.open) dlg.showModal();
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (!drawer || !backdrop) return;
    renderCart();
    drawer.hidden = false;
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('open');
      backdrop.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
    }, 280);
    document.body.style.overflow = '';
  }

  function renderCart() {
    const body = document.getElementById('cartItems');
    const foot = document.getElementById('cartFooter');
    const bar = document.getElementById('cartShippingBar');
    if (!body || !foot || !bar) return;

    const totals = calculateTotals();
    const pct = Math.min(100, Math.round((totals.afterDiscount / FREE_SHIPPING_THRESHOLD) * 100));

    if (cart.length === 0) {
      bar.innerHTML = `<div class="ship-text">شحن مجاني لجميع محافظات مصر للطلبات فوق <strong>${formatEGP(FREE_SHIPPING_THRESHOLD)}</strong></div>`;
      body.innerHTML = `
        <div class="cart-empty">
          <svg><use href="#bag"/></svg>
          <h3>سلتك فارغة حالياً</h3>
          <p>استكشف عطور مجموعة فالي والعود والمسك بأسعار الجنيه المصري.</p>
          <a href="#shop" class="btn-primary-dark" data-close-cart-link>تصفّح المتجر</a>
        </div>`;
      foot.innerHTML = '';
      return;
    }

    bar.innerHTML = `
      <div class="ship-text">
        ${totals.isFreeShipping
          ? '<strong>مبروك! طلبك مؤهّل للشحن المجاني داخل مصر</strong>'
          : `أضف <strong>${formatEGP(totals.remainingForFree)}</strong> إضافية للحصول على شحن مجاني`}
      </div>
      <div class="ship-track"><i style="width:${pct}%"></i></div>`;

    body.innerHTML = cart.map(item => {
      const p = getProduct(item.productId);
      const v = getVariant(p, item.sizeIndex);
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer">
          <div class="cart-item-info">
            <div class="cart-item-top">
              <strong>${escapeHtml(p.name)}</strong>
              <button type="button" class="remove-item" data-remove-item="${p.id}" data-size-idx="${item.sizeIndex}" aria-label="إزالة ${escapeHtml(p.name)}">
                <svg><use href="#trash"/></svg>
              </button>
            </div>
            <div class="cart-item-sub">${escapeHtml(v.label)} · ${formatEGP(v.price)} للعبوة</div>
            <div class="cart-item-bottom">
              <div class="qty-stepper" aria-label="الكمية">
                <button type="button" data-qty-delta="-1" data-item-id="${p.id}" data-size-idx="${item.sizeIndex}" aria-label="تقليل الكمية">−</button>
                <span class="tabular">${CURRENCY_FMT.format(item.qty)}</span>
                <button type="button" data-qty-delta="1" data-item-id="${p.id}" data-size-idx="${item.sizeIndex}" aria-label="زيادة الكمية">+</button>
              </div>
              <strong class="tabular">${formatEGP(v.price * item.qty)}</strong>
            </div>
          </div>
        </div>`;
    }).join('');

    foot.innerHTML = `
      <div class="promo-box">
        ${activePromo ? `
          <div class="promo-applied">
            <span>تم تطبيق كود <strong>${activePromo}</strong> (${PROMO_CODES[activePromo].label})</span>
            <button type="button" id="clearPromo">إزالة</button>
          </div>` : `
          <form id="promoForm" class="promo-form">
            <input type="text" id="promoInput" placeholder="كود الخصم (مثال: GISSAH10)" autocomplete="off">
            <button type="submit">تطبيق</button>
          </form>`}
      </div>
      <div class="cart-summary">
        <div><span>المجموع الفرعي</span><span class="tabular">${formatEGP(totals.subtotal)}</span></div>
        ${totals.discount > 0 ? `<div class="discount-line"><span>الخصم</span><span class="tabular">− ${formatEGP(totals.discount)}</span></div>` : ''}
        <div><span>الشحن التقديري</span><span class="tabular">${totals.isFreeShipping ? 'مجاني' : formatEGP(totals.shipping)}</span></div>
        <div class="cart-total"><span>الإجمالي</span><strong class="tabular">${formatEGP(totals.total)}</strong></div>
      </div>
      <button type="button" class="btn-primary-dark checkout-go" id="openCheckoutBtn">
        <span>إتمام الطلب والدفع</span>
        <svg><use href="#arrow-left"/></svg>
      </button>
      <div class="cart-pay-hint">فيزا · ميزة · فودافون كاش · إنستا باي · فوري · فاليو · عند الاستلام</div>`;
  }

  function generateFawryRef() {
    if (!checkoutData.fawryRef) {
      const rand = () => Math.floor(1000 + Math.random() * 9000);
      checkoutData.fawryRef = `784-${rand()}-${rand()}`;
    }
    return checkoutData.fawryRef;
  }

  function openCheckout() {
    if (!cart.length) {
      notify('أضف منتجاً واحداً على الأقل لإتمام الطلب');
      return;
    }
    closeCartDrawer();
    checkoutStep = 1;
    renderCheckout();
    const dlg = document.getElementById('checkoutDialog');
    if (dlg && !dlg.open) dlg.showModal();
  }

  function renderPaymentFields(totals) {
    const m = checkoutData.paymentMethod;
    if (m === 'card') {
      return `
        <div class="pay-detail">
          <div class="form-field">
            <label for="cardName">الاسم كما يظهر على البطاقة</label>
            <input id="cardName" name="cardName" type="text" required placeholder="محمد أحمد علي" value="${escapeHtml(checkoutData.cardName)}">
          </div>
          <div class="form-field">
            <label for="cardNumber">رقم البطاقة (فيزا / ماستركارد / ميزة)</label>
            <input id="cardNumber" name="cardNumber" type="text" inputmode="numeric" maxlength="19" required dir="ltr" placeholder="5078 0000 0000 0000" value="${escapeHtml(checkoutData.cardNumber)}">
          </div>
          <div class="form-row-2">
            <div class="form-field">
              <label for="cardExpiry">تاريخ الانتهاء</label>
              <input id="cardExpiry" name="cardExpiry" type="text" inputmode="numeric" maxlength="5" required dir="ltr" placeholder="MM/YY" value="${escapeHtml(checkoutData.cardExpiry)}">
            </div>
            <div class="form-field">
              <label for="cardCvv">رمز الأمان (CVV)</label>
              <input id="cardCvv" name="cardCvv" type="text" inputmode="numeric" maxlength="4" required dir="ltr" placeholder="123" value="${escapeHtml(checkoutData.cardCvv)}">
            </div>
          </div>
          <p class="pay-note">دفع تجريبي محلي آمن — لن يتم خصم أي مبلغ فعلي.</p>
        </div>`;
    }
    if (m === 'wallet') {
      return `
        <div class="pay-detail">
          <div class="form-field">
            <label>اختر مزوّد المحفظة الإلكترونية</label>
            <div class="wallet-providers">
              ${['فودافون كاش', 'أورانج كاش', 'اتصالات كاش', 'WE Pay'].map(name => `
                <button type="button" class="size-btn${checkoutData.walletProvider === name ? ' active' : ''}" data-wallet-provider="${name}">${name}</button>
              `).join('')}
            </div>
          </div>
          <div class="form-field">
            <label for="walletNumber">رقم المحفظة (١١ رقم)</label>
            <input id="walletNumber" name="walletNumber" type="tel" dir="ltr" required placeholder="010xxxxxxxx" value="${escapeHtml(checkoutData.walletNumber || checkoutData.phone)}">
          </div>
          <p class="pay-note">سيصلك إشعار تأكيد على تطبيق ${escapeHtml(checkoutData.walletProvider)} بقيمة ${formatEGP(totals.total)} لإتمام الطلب.</p>
        </div>`;
    }
    if (m === 'instapay') {
      return `
        <div class="pay-detail">
          <div class="copy-box">
            <div>
              <span class="copy-label">عنوان التحويل عبر إنستا باي</span>
              <strong dir="ltr">gissah.eg@instapay</strong>
            </div>
            <button type="button" class="copy-btn" data-copy="gissah.eg@instapay"><svg><use href="#copy"/></svg> نسخ</button>
          </div>
          <div class="form-field">
            <label for="instapayHandle">عنوان حسابك أو رقم هاتفك على إنستا باي</label>
            <input id="instapayHandle" name="instapayHandle" type="text" dir="ltr" required placeholder="name@instapay" value="${escapeHtml(checkoutData.instapayHandle)}">
          </div>
          <p class="pay-note">المبلغ المطلوب تحويله: <strong class="tabular">${formatEGP(totals.total)}</strong> — تأكد من مطابقة الاسم قبل التحويل.</p>
        </div>`;
    }
    if (m === 'fawry') {
      const ref = generateFawryRef();
      return `
        <div class="pay-detail">
          <div class="copy-box">
            <div>
              <span class="copy-label">كود مرجع الدفع في فوري</span>
              <strong dir="ltr" class="tabular">${ref}</strong>
            </div>
            <button type="button" class="copy-btn" data-copy="${ref}"><svg><use href="#copy"/></svg> نسخ</button>
          </div>
          <p class="pay-note">صالح لمدة ٤٨ ساعة في أي فرع فوري أو عبر تطبيق myFawry بقيمة <strong class="tabular">${formatEGP(totals.total)}</strong>.</p>
        </div>`;
    }
    if (m === 'installments') {
      const monthly = Math.ceil(totals.total / checkoutData.installmentMonths);
      return `
        <div class="pay-detail">
          <div class="form-field">
            <label>اختر شركة التقسيط</label>
            <div class="wallet-providers">
              ${['ValU (فاليو)', 'Souhoola (سهولة)', 'Sympl (سمبل)'].map(name => `
                <button type="button" class="size-btn${checkoutData.installmentProvider === name ? ' active' : ''}" data-inst-provider="${name}">${name}</button>
              `).join('')}
            </div>
          </div>
          <div class="form-field">
            <label>مدة التقسيط بدون فوائد</label>
            <div class="wallet-providers">
              ${[3, 6, 12].map(months => `
                <button type="button" class="size-btn${checkoutData.installmentMonths === months ? ' active' : ''}" data-inst-months="${months}">
                  ${CURRENCY_FMT.format(months)} أشهر · ${formatEGP(Math.ceil(totals.total / months))}/شهر
                </button>
              `).join('')}
            </div>
          </div>
          <div class="installment-summary">
            <span>قسطك الشهري التقريبي عبر ${escapeHtml(checkoutData.installmentProvider)}:</span>
            <strong class="tabular">${formatEGP(monthly)} / شهرياً</strong>
          </div>
        </div>`;
    }
    return `
      <div class="pay-detail">
        <p class="pay-note">سيتم تسليم طلبك في <strong>${escapeHtml(checkoutData.governorate)}</strong> والدفع نقداً للمندوب بمبلغ <strong class="tabular">${formatEGP(totals.total)}</strong> ${totals.codFee ? `(يشمل رسوم تحصيل ${formatEGP(totals.codFee)})` : '(بدون رسوم إضافية)'}.</p>
      </div>`;
  }

  function renderCheckout() {
    const el = document.getElementById('checkoutContent');
    if (!el) return;
    const totals = calculateTotals();

    if (checkoutStep === 3 && lastOrder) {
      el.innerHTML = `
        <div class="receipt">
          <div class="receipt-icon"><svg><use href="#check"/></svg></div>
          <h2 id="checkoutTitle">تم استلام طلبك بنجاح</h2>
          <p class="receipt-sub">رقم الطلب: <strong dir="ltr" class="tabular">${escapeHtml(lastOrder.id)}</strong> · ${escapeHtml(lastOrder.date)}</p>

          <div class="receipt-grid">
            <div>
              <strong>بيانات التوصيل</strong>
              <p>${escapeHtml(lastOrder.customer.name)}<br>${escapeHtml(lastOrder.customer.phone)}<br>${escapeHtml(lastOrder.customer.governorate)} — ${escapeHtml(lastOrder.customer.address)}</p>
            </div>
            <div>
              <strong>طريقة الدفع</strong>
              <p>${escapeHtml(lastOrder.paymentLabel)}${lastOrder.paymentRef ? `<br><span dir="ltr">${escapeHtml(lastOrder.paymentRef)}</span>` : ''}</p>
            </div>
          </div>

          <div class="receipt-items">
            ${lastOrder.items.map(i => `
              <div>
                <span>${escapeHtml(i.name)} (${escapeHtml(i.sizeLabel)}) × ${CURRENCY_FMT.format(i.qty)}</span>
                <span class="tabular">${formatEGP(i.price * i.qty)}</span>
              </div>`).join('')}
            <div class="receipt-total">
              <strong>الإجمالي النهائي</strong>
              <strong class="tabular">${formatEGP(lastOrder.totals.total)}</strong>
            </div>
          </div>

          <div class="receipt-actions">
            <button type="button" class="btn-primary-dark" data-close-checkout>العودة للمتجر</button>
            <button type="button" class="btn-secondary-dark" data-open="orders">عرض كل طلباتي</button>
          </div>
        </div>`;
      return;
    }

    el.innerHTML = `
      <div class="checkout-shell">
        <div class="checkout-steps">
          <h2 id="checkoutTitle">إتمام الطلب</h2>
          <div class="step-track">
            <span class="${checkoutStep >= 1 ? 'done' : ''}">١. بيانات التوصيل</span>
            <span aria-hidden="true">/</span>
            <span class="${checkoutStep >= 2 ? 'done' : ''}">٢. الدفع المحلي</span>
            <span aria-hidden="true">/</span>
            <span>٣. التأكيد</span>
          </div>
        </div>

        <div class="checkout-layout">
          <div class="checkout-main">
            ${checkoutStep === 1 ? `
              <form id="shippingForm" class="checkout-form">
                <div class="form-row-2">
                  <div class="form-field">
                    <label for="custName">الاسم بالكامل *</label>
                    <input id="custName" name="name" type="text" required placeholder="أحمد محمود حسن" value="${escapeHtml(checkoutData.name)}">
                  </div>
                  <div class="form-field">
                    <label for="custPhone">رقم الموبايل المصري *</label>
                    <input id="custPhone" name="phone" type="tel" dir="ltr" required pattern="^01[0125][0-9]{8}$" placeholder="01012345678" value="${escapeHtml(checkoutData.phone)}">
                  </div>
                </div>
                <div class="form-field">
                  <label for="custGov">المحافظة *</label>
                  <select id="custGov" name="governorate">
                    ${GOVERNORATES.map(g => `<option value="${g.name}"${g.name === checkoutData.governorate ? ' selected' : ''}>${g.name} (${totals.isFreeShipping ? 'شحن مجاني' : formatEGP(g.fee)})</option>`).join('')}
                  </select>
                </div>
                <div class="form-field">
                  <label for="custAddress">العنوان بالتفصيل *</label>
                  <input id="custAddress" name="address" type="text" required placeholder="الشارع، رقم العمارة، الدور، الشقة، أقرب علامة مميزة" value="${escapeHtml(checkoutData.address)}">
                </div>
                <div class="form-field">
                  <label for="custNotes">ملاحظات إضافية للمندوب (اختياري)</label>
                  <input id="custNotes" name="notes" type="text" placeholder="مثال: الاتصال قبل الوصول بنصف ساعة" value="${escapeHtml(checkoutData.notes)}">
                </div>
                <button type="submit" class="btn-primary-dark checkout-go">
                  <span>المتابعة لاختيار طريقة الدفع</span>
                  <svg><use href="#arrow-left"/></svg>
                </button>
              </form>` : `
              <form id="paymentForm" class="checkout-form">
                <div class="pay-list" role="radiogroup" aria-label="اختر طريقة الدفع">
                  ${PAYMENT_METHODS.map(pm => `
                    <button type="button" class="pay-option${checkoutData.paymentMethod === pm.id ? ' active' : ''}"
                      data-pay-method="${pm.id}" role="radio" aria-checked="${checkoutData.paymentMethod === pm.id}">
                      <svg><use href="#${pm.icon}"/></svg>
                      <span class="pay-text">
                        <strong>${pm.label}</strong>
                        <small>${pm.sub}</small>
                      </span>
                    </button>`).join('')}
                </div>
                ${renderPaymentFields(totals)}
                <div class="checkout-btns">
                  <button type="button" class="btn-secondary-dark" id="backToShipping">السابق</button>
                  <button type="submit" class="btn-primary-dark">
                    <span>تأكيد الطلب — ${formatEGP(totals.total)}</span>
                  </button>
                </div>
              </form>`}
          </div>

          <aside class="checkout-summary">
            <h3>ملخص طلبك</h3>
            <div class="summary-list">
              ${cart.map(item => {
                const p = getProduct(item.productId);
                const v = getVariant(p, item.sizeIndex);
                return `
                  <div class="summary-row">
                    <span>${escapeHtml(p.name)} · ${escapeHtml(v.label)} × ${CURRENCY_FMT.format(item.qty)}</span>
                    <span class="tabular">${formatEGP(v.price * item.qty)}</span>
                  </div>`;
              }).join('')}
            </div>
            <div class="summary-totals">
              <div><span>المجموع الفرعي</span><span class="tabular">${formatEGP(totals.subtotal)}</span></div>
              ${totals.discount > 0 ? `<div class="discount-line"><span>الخصم (${activePromo})</span><span class="tabular">− ${formatEGP(totals.discount)}</span></div>` : ''}
              <div><span>الشحن (${escapeHtml(checkoutData.governorate)})</span><span class="tabular">${totals.isFreeShipping ? 'مجاني' : formatEGP(totals.shipping)}</span></div>
              ${totals.codFee > 0 ? `<div><span>رسوم الدفع عند الاستلام</span><span class="tabular">${formatEGP(totals.codFee)}</span></div>` : ''}
              <div class="summary-final"><span>الإجمالي</span><strong class="tabular">${formatEGP(totals.total)}</strong></div>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function completeOrder() {
    const totals = calculateTotals();
    const pm = PAYMENT_METHODS.find(p => p.id === checkoutData.paymentMethod);
    let paymentRef = '';
    if (checkoutData.paymentMethod === 'fawry') paymentRef = `كود فوري: ${checkoutData.fawryRef}`;
    else if (checkoutData.paymentMethod === 'wallet') paymentRef = `${checkoutData.walletProvider}: ${checkoutData.walletNumber || checkoutData.phone}`;
    else if (checkoutData.paymentMethod === 'instapay') paymentRef = `حساب المرسل: ${checkoutData.instapayHandle}`;
    else if (checkoutData.paymentMethod === 'installments') paymentRef = `${checkoutData.installmentProvider} — ${checkoutData.installmentMonths} أشهر × ${formatEGP(Math.ceil(totals.total / checkoutData.installmentMonths))}`;

    const orderNum = `GS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowDate = new Intl.DateTimeFormat('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date());

    lastOrder = {
      id: orderNum,
      date: nowDate,
      customer: {
        name: checkoutData.name,
        phone: checkoutData.phone,
        governorate: checkoutData.governorate,
        address: checkoutData.address
      },
      paymentLabel: pm ? pm.label : checkoutData.paymentMethod,
      paymentRef,
      items: cart.map(item => {
        const p = getProduct(item.productId);
        const v = getVariant(p, item.sizeIndex);
        return { productId: p.id, name: p.name, sizeLabel: v.label, price: v.price, qty: item.qty };
      }),
      totals
    };

    orders.unshift(lastOrder);
    orders = orders.slice(0, 20);
    persistOrders();

    cart = [];
    activePromo = null;
    checkoutData.fawryRef = '';
    persistCart();
    updateCartBadges();
    renderCart();

    checkoutStep = 3;
    renderCheckout();
    notify(`تم تأكيد طلبك رقم ${orderNum}`);
  }

  function renderOrdersHTML() {
    if (!orders.length) {
      return `<p>لا توجد طلبات مسجّلة حتى الآن. أضف عطرك المفضّل إلى السلة لإتمام أول طلب.</p>
              <a class="cta" href="#shop" data-close>تصفّح المتجر</a>`;
    }
    return orders.map(o => `
      <div class="order-history-card">
        <div class="order-history-top">
          <strong dir="ltr" class="tabular">${escapeHtml(o.id)}</strong>
          <span>${escapeHtml(o.date)}</span>
        </div>
        <div class="order-history-meta">${escapeHtml(o.customer.governorate)} · ${escapeHtml(o.paymentLabel)}</div>
        <div class="order-history-items">${o.items.map(i => `${escapeHtml(i.name)} (${escapeHtml(i.sizeLabel)}) × ${CURRENCY_FMT.format(i.qty)}`).join(' · ')}</div>
        <div class="order-history-total tabular">الإجمالي: <strong>${formatEGP(o.totals.total)}</strong></div>
      </div>`).join('');
  }

  function bindEvents() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('button, a');
      if (!btn) return;
      const d = btn.dataset;

      if ('openCart' in d) {
        openCartDrawer();
      } else if (btn.id === 'closeCart' || 'closeCartLink' in d) {
        closeCartDrawer();
      } else if ('category' in d) {
        activeCategory = d.category;
        renderCategoryFilters();
        renderProducts();
      } else if ('pickSize' in d) {
        const pid = d.pickSize;
        selectedSizes[pid] = Number(d.sizeIdx);
        renderProducts();
      } else if ('addCart' in d) {
        addToCart(d.addCart, Number(d.sizeIdx), 1, false);
      } else if ('pdp' in d) {
        renderPDP(d.pdp);
      } else if ('closePdp' in d) {
        document.getElementById('pdpDialog')?.close();
      } else if ('pdpPhoto' in d) {
        const photo = document.getElementById('pdpMainPhoto');
        if (photo) photo.src = d.pdpPhoto;
        document.querySelectorAll('.pdp-thumb').forEach(t => t.classList.toggle('active', t === btn));
      } else if ('pdpSize' in d) {
        renderPDP(d.pdpSize, Number(d.sizeIdx));
        renderProducts();
      } else if ('pdpAdd' in d) {
        addToCart(d.pdpAdd, Number(d.sizeIdx), 1, true);
        document.getElementById('pdpDialog')?.close();
      } else if ('pdpBuy' in d) {
        addToCart(d.pdpBuy, Number(d.sizeIdx), 1, false);
        document.getElementById('pdpDialog')?.close();
        openCheckout();
      } else if ('qtyDelta' in d) {
        changeQty(d.itemId, Number(d.sizeIdx), Number(d.qtyDelta));
      } else if ('removeItem' in d) {
        removeItem(d.removeItem, Number(d.sizeIdx));
      } else if (btn.id === 'clearPromo') {
        clearPromoCode();
      } else if (btn.id === 'openCheckoutBtn') {
        openCheckout();
      } else if ('closeCheckout' in d) {
        document.getElementById('checkoutDialog')?.close();
      } else if (btn.id === 'backToShipping') {
        checkoutStep = 1;
        renderCheckout();
      } else if ('payMethod' in d) {
        checkoutData.paymentMethod = d.payMethod;
        renderCheckout();
      } else if ('walletProvider' in d) {
        checkoutData.walletProvider = d.walletProvider;
        renderCheckout();
      } else if ('instProvider' in d) {
        checkoutData.installmentProvider = d.instProvider;
        renderCheckout();
      } else if ('instMonths' in d) {
        checkoutData.installmentMonths = Number(d.instMonths);
        renderCheckout();
      } else if ('copy' in d) {
        navigator.clipboard?.writeText(d.copy).then(() => notify('تم النسخ إلى الحافظة')).catch(() => notify(d.copy));
      }
    });

    document.getElementById('cartBackdrop')?.addEventListener('click', closeCartDrawer);

    document.getElementById('sortSelect')?.addEventListener('change', e => {
      activeSort = e.target.value;
      renderProducts();
    });

    document.addEventListener('change', e => {
      if (e.target.id === 'custGov') {
        checkoutData.governorate = e.target.value;
        const nameEl = document.getElementById('custName');
        const phoneEl = document.getElementById('custPhone');
        const addrEl = document.getElementById('custAddress');
        const notesEl = document.getElementById('custNotes');
        if (nameEl) checkoutData.name = nameEl.value;
        if (phoneEl) checkoutData.phone = phoneEl.value;
        if (addrEl) checkoutData.address = addrEl.value;
        if (notesEl) checkoutData.notes = notesEl.value;
        renderCheckout();
      }
    });

    document.addEventListener('submit', e => {
      if (e.target.id === 'promoForm') {
        e.preventDefault();
        applyPromoCode(document.getElementById('promoInput')?.value || '');
      } else if (e.target.id === 'shippingForm') {
        e.preventDefault();
        const fd = new FormData(e.target);
        checkoutData.name = String(fd.get('name') || '').trim();
        checkoutData.phone = String(fd.get('phone') || '').trim();
        checkoutData.governorate = String(fd.get('governorate') || 'القاهرة');
        checkoutData.address = String(fd.get('address') || '').trim();
        checkoutData.notes = String(fd.get('notes') || '').trim();
        checkoutStep = 2;
        renderCheckout();
      } else if (e.target.id === 'paymentForm') {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (fd.get('cardName')) checkoutData.cardName = String(fd.get('cardName'));
        if (fd.get('cardNumber')) checkoutData.cardNumber = String(fd.get('cardNumber'));
        if (fd.get('cardExpiry')) checkoutData.cardExpiry = String(fd.get('cardExpiry'));
        if (fd.get('cardCvv')) checkoutData.cardCvv = String(fd.get('cardCvv'));
        if (fd.get('walletNumber')) checkoutData.walletNumber = String(fd.get('walletNumber'));
        if (fd.get('instapayHandle')) checkoutData.instapayHandle = String(fd.get('instapayHandle'));
        completeOrder();
      }
    });

    document.addEventListener('input', e => {
      if (e.target.id === 'cardNumber') {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
        e.target.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
      } else if (e.target.id === 'cardExpiry') {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
        e.target.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
      }
    });

    // إغلاق النوافذ عند النقر خارجها
    ['pdpDialog', 'checkoutDialog'].forEach(id => {
      const dlg = document.getElementById(id);
      dlg?.addEventListener('click', ev => {
        if (ev.target !== dlg) return;
        const r = dlg.getBoundingClientRect();
        if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) dlg.close();
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const drawer = document.getElementById('cartDrawer');
        if (drawer && !drawer.hidden) closeCartDrawer();
      }
    });
  }

  function init() {
    renderCategoryFilters();
    renderProducts();
    updateCartBadges();
    bindEvents();
  }

  return {
    PRODUCTS,
    formatEGP,
    init,
    addToCart,
    openCartDrawer,
    renderProducts,
    renderPDP,
    renderOrdersHTML
  };
})();
