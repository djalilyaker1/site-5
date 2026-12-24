(() => {
  const selector = document.querySelector('#siteLanguage');
  const meta = document.querySelector('meta[name="description"]');
  const content = document.querySelectorAll('[data-i18n]');
  const labels = document.querySelectorAll('[data-label]');
  // Le français est directement dans la page, y compris lorsque JavaScript est désactivé.
  const fr = { title: document.title, meta: meta.content };
  content.forEach(el => { fr[el.dataset.i18n] = el.innerHTML; });
  labels.forEach(el => { fr[el.dataset.label] = el.getAttribute('aria-label'); });
  const languages = {
    fr,
    en: {
      title: 'EURL SIERA SAMY CONSTRUCTION | Construction and property development',
      meta: 'Since 2010, EURL SIERA SAMY CONSTRUCTION has worked with businesses on property development, construction, aluminium joinery, engineering and electrical installations.',
      skip: 'Skip to content',
      nav: 'Main navigation',
      home: 'Siera Samy Construction — Home',
      language: 'Choose language',
      about: 'About us',
      work: 'Projects',
      services: 'Services',
      contact: 'Contact',
      top: 'Back to top',
      headline: 'Building for<br><em>businesses.</em>',
      lead: 'Since 2010, we have worked with companies, property developers and investors on construction and real estate projects.',
      seeWork: 'Our projects',
      seeServices: 'Our services',
      discover: 'About the company',
      quick: 'Explore our services',
      promotion: 'Property development',
      building: 'Building construction',
      aluminium: 'Aluminium joinery',
      studies: 'Engineering studies',
      electric: 'Electrical work',
      historyTitle: 'A family business <em>since 2010.</em>',
      history: 'Mr Beladjal Hocine and his son, Mr Beladjal Sofiane, founded EURL SIERA SAMY CONSTRUCTION in 2010. Over the years, the company has expanded its expertise in building construction, property development and technical services.',
      vision: 'Our five complementary trades allow us to support businesses from the initial engineering studies through construction and finishing work.',
      clientsTitle: 'We work exclusively with professional clients',
      clients: 'Our clients include construction companies, property developers, private companies and corporate groups, investors, business operators, institutions and professional organisations.',
      b2b: 'We do not sell directly to the general public.',
      promiseTitle: 'Our commitments',
      promise: 'We build lasting relationships based on trust by delivering quality work, honouring our contractual commitments and controlling costs.',
      refsTitle: 'Our property <em>projects.</em>',
      experience: 'Since 2010, we have helped deliver residential developments, mixed-use buildings and individual property projects.',
      kouba: 'Kouba',
      belvedere: 'Ben Belvédère',
      homes25: '25 residential units',
      homes14: '14 residential units',
      mixed: 'Mixed-use building',
      residential: 'Residential development',
      sketches: 'Conceptual illustrations only. The drawings do not depict the actual project designs.',
      otherWork: 'We have also completed several other residential developments and individual property projects. We bring this experience to each new partnership.',
      fieldsTitle: 'Our areas of <em>expertise.</em>',
      fields: 'Our work on residential and commercial buildings ranges from engineering studies to aluminium joinery and electrical installations.',
      talk: 'Discuss your project',
      promotionText: 'We develop and deliver residential and commercial property projects.',
      buildingText: 'We construct residential and commercial buildings and carry out finishing work.',
      aluminiumText: 'We manufacture and install aluminium doors, windows and façades, as well as bespoke aluminium structures.',
      studiesText: 'We prepare projects, conduct engineering studies and oversee and coordinate building work.',
      electricText: 'We carry out general electrical installations and electrical work in buildings.',
      phoneLabel: 'Phone',
      proContact: 'Business enquiries',
      contactTitle: 'Let’s discuss your <em>next project.</em>',
      contactText: 'For construction, fit-out or property development enquiries, contact our team by phone or WhatsApp.',
      signature: 'Since 2010 · Expertise, construction and professional partnerships.',
      copyright: '© 2026 · All rights reserved.'
    },
    ar: {
      title: 'سيرا سامي للبناء | البناء والترقية العقارية',
      meta: 'ترافق سيرا سامي للبناء المهنيين منذ عام 2010 في الترقية العقارية والبناء ونجارة الألمنيوم والدراسات التقنية والأشغال الكهربائية.',
      skip: 'الانتقال إلى المحتوى',
      nav: 'القائمة الرئيسية',
      home: 'سيرا سامي للبناء — الرئيسية',
      language: 'اختيار اللغة',
      about: 'من نحن',
      work: 'إنجازاتنا',
      services: 'خدماتنا',
      contact: 'اتصل بنا',
      top: 'العودة إلى الأعلى',
      headline: 'نبني مشاريع<br><em>المهنيين.</em>',
      lead: 'منذ عام 2010، نرافق الشركات والمرقّين العقاريين والمستثمرين في مشاريع البناء والترقية العقارية.',
      seeWork: 'إنجازاتنا',
      seeServices: 'خدماتنا',
      discover: 'تعرّف على المؤسسة',
      quick: 'تصفّح مجالات نشاطنا',
      promotion: 'الترقية العقارية',
      building: 'إنجاز المباني',
      aluminium: 'نجارة الألمنيوم',
      studies: 'الدراسات التقنية',
      electric: 'الأشغال الكهربائية',
      historyTitle: 'مؤسسة عائلية <em>منذ عام 2010.</em>',
      history: 'أسّس السيد <bdi>Beladjal Hocine</bdi> وابنه السيد <bdi>Beladjal Sofiane</bdi> مؤسسة سيرا سامي للبناء (EURL SIERA SAMY CONSTRUCTION) عام 2010. ومع توالي المشاريع، وسّعت المؤسسة نشاطها في مجالات البناء والترقية العقارية والأشغال التقنية.',
      vision: 'نجمع بين خمسة مجالات متكاملة لنرافق المهنيين من إعداد الدراسات إلى إنجاز الأشغال والتشطيبات.',
      clientsTitle: 'خدماتنا موجّهة حصريًا للمهنيين',
      clients: 'نتعامل مع شركات البناء والإنجاز والمرقّين العقاريين والشركات الخاصة ومجمّعات الشركات والمستثمرين والمتعاملين الاقتصاديين والمؤسسات والهيئات المهنية.',
      b2b: 'لا نمارس البيع المباشر للجمهور.',
      promiseTitle: 'التزاماتنا',
      promise: 'نحرص على جودة الخدمات واحترام التزاماتنا التعاقدية والتحكّم في التكاليف لبناء علاقات مهنية دائمة قائمة على الثقة.',
      refsTitle: 'من إنجازاتنا <em>العقارية.</em>',
      experience: 'منذ عام 2010، ساهمنا في إنجاز برامج سكنية جماعية ومبانٍ متعددة الوظائف ومشاريع عقارية فردية.',
      kouba: 'القبة',
      belvedere: 'بن بلفيدير',
      homes25: '25 مسكنًا',
      homes14: '14 مسكنًا',
      mixed: 'عمارة متعددة الوظائف',
      residential: 'برنامج سكني',
      sketches: 'رسومات توضيحية لا تمثّل المخططات الفعلية للمشاريع.',
      otherWork: 'أنجزنا أيضًا عدة برامج سكنية أخرى ومشاريع عقارية فردية، ونضع هذه الخبرة في خدمة شراكات جديدة.',
      fieldsTitle: 'مجالات <em>نشاطنا.</em>',
      fields: 'نتدخل في المشاريع السكنية والتجارية، من إعداد الدراسات التقنية إلى تركيب نجارة الألمنيوم والتجهيزات الكهربائية.',
      talk: 'تواصل معنا بشأن مشروعك',
      promotionText: 'نطوّر وننجز برامج عقارية سكنية وتجارية.',
      buildingText: 'نتولّى بناء المباني السكنية والتجارية وإنجاز أشغال التشطيب.',
      aluminiumText: 'نصنع ونركّب أبواب ونوافذ وواجهات الألمنيوم، وننجز أيضًا هياكل من الألمنيوم حسب الطلب.',
      studiesText: 'نحضّر المشاريع وننجز الدراسات التقنية للمباني ونتولّى متابعة الأشغال وتنسيقها.',
      electricText: 'ننجز التركيبات الكهربائية العامة وأشغال الكهرباء في المباني.',
      phoneLabel: 'الهاتف',
      proContact: 'للتواصل المهني',
      contactTitle: 'لنتحدث عن <em>مشروعك القادم.</em>',
      contactText: 'لمناقشة مشروع بناء أو تهيئة أو ترقية عقارية، تواصل مع فريقنا عبر الهاتف أو واتساب.',
      signature: 'منذ عام 2010 · خبرة وإنجاز وشراكة مهنية.',
      copyright: '© 2026 · جميع الحقوق محفوظة.'
    }
  };

  const preference = 'ss-construction-language';
  function applyLanguage(value) {
    const lang = Object.hasOwn(languages, value) ? value : 'fr';
    const dict = languages[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.title;
    meta.content = dict.meta;
    content.forEach(el => { el.innerHTML = dict[el.dataset.i18n]; });
    labels.forEach(el => { el.setAttribute('aria-label', dict[el.dataset.label]); });
    selector.value = lang;
    window.dispatchEvent(new Event('languagechange'));
  }

  let saved;
  try { saved = localStorage.getItem(preference); } catch { /* Stockage privé */ }
  applyLanguage(saved);
  selector.addEventListener('change', () => {
    applyLanguage(selector.value);
    try { localStorage.setItem(preference, selector.value); } catch { /* Stockage privé */ }
  });
})();
