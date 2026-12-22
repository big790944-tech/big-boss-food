/**
 * BIG BOSS food — v2 Interactive Bilingual Menu (FR / AR),
 * Algiers Live Status, Sticky Scrollspy Tabs, Cart Sheet & WhatsApp Fallback
 */
(function () {
  "use strict";

  const CFG = window.BIG_BOSS_CONFIG;
  const CART_KEY = "bbf_cart_v2";
  const LANG_KEY = "bbf_lang_v2";
  const CUSTOMER_KEY = "bbf_customer_v1";

  const I18N = {
    fr: {
      pageTitle: "BIG BOSS food – Cité Draria, Alger | Shawarma, Pizzas & Plats jusqu'à 04h00",
      skipToContent: "Aller au contenu principal",
      brandSub: "Cité Draria, Alger",
      navSpecialties: "Spécialités",
      navMenu: "Le Menu",
      navDelivery: "Livraison & Nuit",
      navGallery: "Galerie",
      navSocial: "Réseaux",
      navContact: "Localisation",
      cartBtn: "Panier",
      ariaMainNav: "Navigation principale",
      ariaLangSwitch: "Choisir la langue",
      ariaOpenCart: "Ouvrir le panier",
      ariaMobileMenu: "Menu de navigation",
      ariaMobileNav: "Navigation mobile",
      ariaSearchInput: "Rechercher dans le menu",
      ariaSearchClear: "Effacer la recherche",
      ariaCategoryTabs: "Catégories du menu",
      ariaBottomBar: "Actions rapides",
      ariaWaFab: "Commander sur WhatsApp",
      ariaClose: "Fermer",
      ariaLightbox: "Aperçu de l'image",
      heroLocation: "Cité Draria, Alger • Goût Authentique",
      heroTitle: "Shawarma, Pizzas & Plats Chauds jusqu'à 04h00 du matin.",
      heroDesc: "Des ingrédients frais préparés chaque jour, des portions généreuses dès 250 DA et une livraison rapide partout à Alger — à midi comme tard dans la nuit.",
      heroCtaMenu: "Commander maintenant",
      heroCtaWhatsappLabel: "WhatsApp •",
      heroCtaCallLabel: "Appeler •",
      heroCtaMap: "Google Maps",
      factStatusLabel: "7j/7 • 11h–04h",
      factDeliveryLabel: "Livraison",
      factDeliveryVal: "Partout à Alger",
      factPriceLabel: "Prix accessibles",
      factPriceVal: "Dès 250 DA",
      factRatingLabel: "Avis Google",
      factCity: "Draria",
      statusOpen: "Ouvert • 04h00",
      statusClosingSoon: "Bientôt fermé",
      statusClosed: "Fermé • 11h00",
      specEyebrow: "Nos Incontournables",
      specTitle: "Des saveurs généreuses préparées à la commande",
      specSub: "De la broche de shawarma dorée au four à pizza, chaque plat est servi chaud et généreusement garni.",
      specPrice1: "Dès 600 DA",
      specPrice2: "Dès 350 DA",
      specPrice3: "Dès 250 DA",
      specCard1Title: "Assiettes Shawarma & Plats",
      specCard1Desc: "Shawarma viande, poulet ou mixte, Arabi toastés et plats complets au riz ou boulgour.",
      specCard2Title: "Pizzas Artisanales Fondantes",
      specCard2Desc: "Pizza Simple à 350 DA, 3 Fromages, Thon, Poulet Fumé, Viande ou Merguez sorties du four.",
      specCard3Title: "Sandwichs, Kebbeh & Falafels",
      specCard3Desc: "Shawarma Poulet à 350 DA, Crispy, Mexicain, Suprême, Burgers, Kebbeh et Moutabbalat frais.",
      specExplore: "Voir dans le menu →",
      menuEyebrow: "La Carte Officielle",
      menuTitle: "Composez votre commande en un clic",
      menuSubWa: "Sélectionnez vos plats favoris, ajustez les quantités et envoyez votre commande directement sur WhatsApp.",
      menuSubNoWa: "Sélectionnez vos plats favoris pour préparer votre récapitulatif, puis commandez par téléphone ou sur Messenger.",
      menuPosterBtn: "Voir l'affiche du Menu",
      searchPlaceholder: "Rechercher un plat (ex: Shawarma, Pizza, Crispy...)",
      badgePopular: "Best-Seller",
      badgeSport: "Protéines",
      addBtn: "+ Ajouter",
      ariaInc: "Augmenter la quantité",
      ariaDec: "Diminuer la quantité",
      emptyMenu: "Aucun plat ne correspond à votre recherche.",
      resetSearchBtn: "Afficher tout le menu",
      countItemsSingular: "plat",
      countItemsPlural: "plats",
      searchResultsSingular: "résultat trouvé",
      searchResultsPlural: "résultats trouvés",
      promiseEyebrow: "Toujours Là Pour Vous",
      promiseTitle: "Ouvert chaque nuit jusqu'à 04h00 & Livraison partout à Alger",
      promiseSub: "Envie d'un vrai repas chaud après le travail, après votre séance de sport ou tard dans la soirée ? BIG BOSS food vous sert 7 jours sur 7 sans interruption.",
      point1Title: "Service Tardif : 11h00 – 04h00",
      point1Desc: "Déjeuner, dîner et petites faims nocturnes tous les jours de la semaine à Draria.",
      point2Title: "Livraison Toutes Communes d'Alger",
      point2PrefixWa: "Commandez directement sur WhatsApp au",
      point2PrefixNoWa: "Commandez par téléphone au",
      point2Suffix: "et recevez vos plats bien chauds.",
      point3Title: "Choix Sportif & Famille",
      point3Desc: "À deux pas de Point Gym Draria : Assiettes Poulet ou Viande + Riz à 800 DA, et plateaux familiaux.",
      storefrontLabel: "Façade BIG BOSS food — Cité Draria",
      storefrontHours: "11h00 – 04h00",
      galEyebrow: "En Images",
      galTitle: "Notre cuisine & notre restaurant à Draria",
      galSub: "Cliquez sur une photo pour l'agrandir et découvrir l'ambiance et la gourmandise de BIG BOSS food.",
      gal1: "BIG BOSS food — Façade illuminée à Cité Draria",
      gal2: "Croustillants au fromage fondant",
      gal3: "Pizza 3 Fromages — 700 DA",
      gal4: "Assiette Shawarma Mixte — 1000 DA",
      gal5: "Kebbeh, Falafels & Moutabbalat",
      gal6: "Accueil & Salle sur place — Cité Draria",
      socEyebrow: "Rejoignez la Communauté",
      socTitle: "Suivez-nous chaque jour sur nos réseaux",
      socSub: "Vidéos de préparation en direct, nouveautés, offres exclusives et coulisses de BIG BOSS food à Draria.",
      socIgDesc: "Stories du jour, plats chauds et promos exclusives.",
      socTtDesc: "Reels gourmands et coulisses de la broche en vidéo.",
      socFbDesc: "Menu complet, actualités et messages Messenger directs.",
      revTitle: "Vous avez apprécié votre repas chez BIG BOSS food ?",
      revSub: "Partagez votre avis sur Google Maps en 10 secondes — votre soutien compte énormément !",
      revBtn: "Laisser un avis sur Google ★",
      locEyebrow: "Nous Trouver & Commander",
      locTitle: "Rendez-nous visite à Cité Draria",
      infoAddrLabel: "Adresse",
      infoAddrVal: CFG.address.fr,
      infoLandmarks: CFG.address.landmarksFr,
      infoHoursLabel: "Horaires d'ouverture",
      infoHoursVal: "Tous les jours (7j/7) : 11h00 – 04h00",
      infoPhoneLabelWa: "Téléphone & WhatsApp",
      infoPhoneLabelNoWa: "Téléphone (Commandes)",
      infoDeliveryLabel: "Livraison",
      infoDeliveryVal: "Livraison rapide disponible partout à Alger",
      btnCall: "Appeler Maintenant",
      btnWhatsappDirect: "WhatsApp Direct",
      btnMessengerDirect: "Message Messenger",
      openMapsApp: "Ouvrir l'itinéraire Google Maps →",
      footerTag: "Cité Draria, Alger • Goût Authentique",
      footerAbout: "Shawarma authentique, pizzas fondantes, plats généreux et entrées orientales servis chaque jour de 11h00 à 04h00 à Cité Draria.",
      footerNavTitle: "Navigation",
      footerReviewLink: "Laisser un avis Google ★",
      footerContactTitle: "Contact & Réseaux",
      footerHoursPrefix: "Ouvert 7j/7 :",
      footerMapsLink: "Itinéraire Google Maps",
      footerRights: "Tous droits réservés.",
      footerAddrShort: "Cité Draria, Alger • Livraison toutes communes",
      barCall: "Appeler",
      barMaps: "Itinéraire",
      barOrder: "Commander",
      drawerTitle: "Votre Commande",
      cartEmptyWa: "Votre panier est vide. Ajoutez vos plats préférés depuis le menu pour commander sur WhatsApp !",
      cartEmptyNoWa: "Votre panier est vide. Ajoutez vos plats préférés pour préparer votre commande avant d'appeler ou d'écrire sur Messenger !",
      modeLabel: "Mode de commande",
      modeDelivery: "Livraison",
      modePickup: "À emporter",
      modeDinein: "Sur place",
      nameLabel: "Votre nom",
      namePlaceholder: "Ex: Amine",
      addrFieldLabel: "Commune & adresse (Alger) *",
      addrPlaceholder: "Ex: Draria / El Achour / Hydra...",
      addrRequiredErr: "Veuillez indiquer votre commune ou adresse pour la livraison.",
      notesLabel: "Remarques (optionnel)",
      notesPlaceholder: "Ex: Extra sauce ail, sans oignons...",
      totalLabel: "Total estimé",
      sendOrderBtn: "Envoyer la commande sur WhatsApp",
      callOrderBtnPrefix: "Appeler •",
      messengerOrderBtn: "Commander via Messenger",
      noWaNote: "Votre récapitulatif est copié automatiquement pour le coller sur Messenger ou le lire lors de l'appel.",
      clearCartBtn: "Vider le panier",
      toastAddedPrefix: "Ajouté :",
      toastEmptyCart: "Ajoutez au moins un plat au panier avant de commander.",
      toastCopiedCall: "Récapitulatif copié ! Appel en cours…",
      toastCopiedMessenger: "Commande copiée ! Collez-la dans Messenger…",
      toastCopyFallback: "Ouverture de Messenger…",
      toastCleared: "Panier vidé.",
      posterCaption: "Affiche Menu BIG BOSS food — Prix en Dinars Algériens (DA)"
    },
    ar: {
      pageTitle: "BIG BOSS food – حي درارية، الجزائر | شاورما، بيتزا وأطباق حتى 04:00 صباحاً",
      skipToContent: "الانتقال إلى المحتوى الرئيسي",
      brandSub: "حي درارية، الجزائر",
      navSpecialties: "تخصصاتنا",
      navMenu: "المنيو",
      navDelivery: "التوصيل والسهرة",
      navGallery: "معرض الصور",
      navSocial: "حساباتنا",
      navContact: "الموقع والتواصل",
      cartBtn: "سلّتي",
      ariaMainNav: "التنقل الرئيسي",
      ariaLangSwitch: "اختيار اللغة",
      ariaOpenCart: "فتح سلة الطلبات",
      ariaMobileMenu: "قائمة التنقل",
      ariaMobileNav: "قائمة الهاتف",
      ariaSearchInput: "البحث في المنيو",
      ariaSearchClear: "مسح البحث",
      ariaCategoryTabs: "أقسام المنيو",
      ariaBottomBar: "إجراءات سريعة",
      ariaWaFab: "اطلب عبر واتساب",
      ariaClose: "إغلاق",
      ariaLightbox: "معاينة الصورة",
      heroLocation: "حي درارية، الجزائر العاصمة • الطعم الأصيل",
      heroTitle: "شاورما، بيتزا وأطباق ساخنة يومياً حتى 04:00 فجراً.",
      heroDesc: "مكونات طازجة تُحضّر يومياً، وجبات سخية ابتداءً من 250 دج، وتوصيل سريع لجميع بلديات الجزائر العاصمة — في الغداء، العشاء، وحتى آخر الليل.",
      heroCtaMenu: "اطلب الآن",
      heroCtaWhatsappLabel: "واتساب •",
      heroCtaCallLabel: "اتصل •",
      heroCtaMap: "خرائط جوجل",
      factStatusLabel: "يومياً 11:00–04:00",
      factDeliveryLabel: "التوصيل",
      factDeliveryVal: "كل بلديات العاصمة",
      factPriceLabel: "أسعار مناسبة",
      factPriceVal: "ابتداءً من 250 دج",
      factRatingLabel: "تقييم جوجل",
      factCity: "درارية",
      statusOpen: "مفتوح الآن",
      statusClosingSoon: "يغلق قريباً",
      statusClosed: "مغلق حالياً",
      specEyebrow: "الأكثر طلباً",
      specTitle: "نكهات سخية تُحضّر ساخنة عند الطلب",
      specSub: "من سيخ الشاورما الذهبي إلى فرن البيتزا الساخن، كل طبق يُقدم طازجاً وبجودة عالية.",
      specPrice1: "ابتداءً من 600 دج",
      specPrice2: "ابتداءً من 350 دج",
      specPrice3: "ابتداءً من 250 دج",
      specCard1Title: "صحون الشاورما والأطباق الرئيسية",
      specCard1Desc: "شاورما لحم، دجاج أو ميكست، شاورما عربي محمصة، وأطباق مشبعة مع الأرز أو البرغل.",
      specCard2Title: "بيتزا طازجة بالجبن الذائب",
      specCard2Desc: "بيتزا سامبل بـ 350 دج، 3 أجبان، تونة، دجاج مدخن، لحم أو مرقاز ساخنة من الفرن.",
      specCard3Title: "سندويتشات، كبة وفلافل",
      specCard3Desc: "شاورما دجاج بـ 350 دج، كريسبي، مكسيكان، سوبريم، برغر، كبة مقرمشة ومتبلات يومية.",
      specExplore: "شاهد في المنيو ←",
      menuEyebrow: "القائمة الرسمية بالأسعار",
      menuTitle: "جهّز طلبك بضغطة زر واحدة",
      menuSubWa: "اختر أطباقك المفضلة وحدد الكميات، ثم أرسل طلبك مباشرة ومنظماً إلى واتساب المطعم.",
      menuSubNoWa: "اختر أطباقك المفضلة لتجهيز قائمة طلبك، ثم أكّد الطلب عبر الهاتف أو رسالة ماسنجر.",
      menuPosterBtn: "عرض صورة المنيو الكامل",
      searchPlaceholder: "ابحث عن طبق (مثال: شاورما، بيتزا، كريسبي...)",
      badgePopular: "الأكثر طلباً",
      badgeSport: "بروتين",
      addBtn: "+ أضف",
      ariaInc: "زيادة الكمية",
      ariaDec: "إنقاص الكمية",
      emptyMenu: "لا يوجد طبق مطابق لبحثك حالياً.",
      resetSearchBtn: "عرض كل المنيو",
      countItemsSingular: "صنف",
      countItemsPlural: "أصناف",
      searchResultsSingular: "نتيجة مطابقة",
      searchResultsPlural: "نتائج مطابقة",
      promiseEyebrow: "دائماً في خدمتكم",
      promiseTitle: "مفتوحون كل ليلة حتى 04:00 فجراً وتوصيل لكل الجزائر",
      promiseSub: "جائع بعد العمل، بعد حصتك الرياضية، أو في منتصف الليل؟ مطعم BIG BOSS food يرحب بكم طوال أيام الأسبوع بلا انقطاع.",
      point1Title: "خدمة ليلية حتى 04:00 صباحاً",
      point1Desc: "غداء، عشاء، وسهرات آخر الليل يومياً في حي درارية.",
      point2Title: "التوصيل لجميع بلديات العاصمة",
      point2PrefixWa: "اطلب مباشرة عبر واتساب على",
      point2PrefixNoWa: "اطلب مباشرة عبر الهاتف على",
      point2Suffix: "ويصلك طلبك ساخناً لباب دارك.",
      point3Title: "خيارات للرياضيين والعائلات",
      point3Desc: "بجوار Point Gym Draria مباشرة: صحون دجاج أو لحم + أرز بـ 800 دج وصحون عائلية.",
      storefrontLabel: "واجهة مطعم BIG BOSS food — حي درارية",
      storefrontHours: "11:00 – 04:00",
      galEyebrow: "صور من المطعم",
      galTitle: "أطباقنا وأجواء BIG BOSS food في درارية",
      galSub: "اضغط على أي صورة لتكبيرها واستكشاف واجهة المطعم وأشهى الأطباق.",
      gal1: "واجهة مطعم BIG BOSS food في حي درارية",
      gal2: "سيجار مقرمش بالجبن الذائب",
      gal3: "بيتزا 3 أجبان — 700 دج",
      gal4: "صحن شاورما ميكست — 1000 دج",
      gal5: "كبة، فلافل ومقبلات شرقية",
      gal6: "صالة نظيفة ومريحة للأكل في المكان — درارية",
      socEyebrow: "انضم إلى عائلتنا",
      socTitle: "تابعنا يومياً على مواقع التواصل",
      socSub: "فيديوهات التحضير اليومية، العروض الحصرية، وأشهى الأطباق مباشرة من مطعمنا في درارية.",
      socIgDesc: "ستوريات يومية، أطباق ساخنة، وعروض خاصة.",
      socTtDesc: "مقاطع ريلز شهية وكواليس الشاورما والبيتزا.",
      socFbDesc: "المنيو الكامل، الأخبار، والتواصل المباشر عبر ماسنجر.",
      revTitle: "هل أعجبتك وجبتك في BIG BOSS food؟",
      revSub: "شاركنا تقييمك على خرائط جوجل في 10 ثوانٍ فقط — دعمك يسعدنا ويشجعنا دائماً!",
      revBtn: "قيّمنا على خرائط جوجل ★",
      locEyebrow: "موقعنا والتواصل",
      locTitle: "زورونا في حي درارية أو اطلبوا الآن",
      infoAddrLabel: "العنوان",
      infoAddrVal: CFG.address.ar,
      infoLandmarks: CFG.address.landmarksAr,
      infoHoursLabel: "أوقات العمل",
      infoHoursVal: "يومياً (7/7): من 11:00 صباحاً حتى 04:00 فجراً",
      infoPhoneLabelWa: "الهاتف والواتساب",
      infoPhoneLabelNoWa: "الهاتف (للطلبات)",
      infoDeliveryLabel: "التوصيل",
      infoDeliveryVal: "التوصيل متوفر لجميع بلديات الجزائر العاصمة",
      btnCall: "اتصل الآن",
      btnWhatsappDirect: "مراسلة واتساب",
      btnMessengerDirect: "رسالة ماسنجر",
      openMapsApp: "افتح المسار في خرائط جوجل ←",
      footerTag: "حي درارية، الجزائر العاصمة • الطعم الأصيل",
      footerAbout: "شاورما أصيلة، بيتزا بالجبن الذائب، أطباق سخية ومقبلات شرقية يومياً من 11:00 صباحاً حتى 04:00 فجراً في حي درارية.",
      footerNavTitle: "روابط سريعة",
      footerReviewLink: "قيّمنا على جوجل ★",
      footerContactTitle: "التواصل والحسابات",
      footerHoursPrefix: "مفتوح 7/7 :",
      footerMapsLink: "موقعنا على خرائط جوجل",
      footerRights: "جميع الحقوق محفوظة.",
      footerAddrShort: "حي درارية، الجزائر • توصيل لكل البلديات",
      barCall: "اتصال",
      barMaps: "المسار",
      barOrder: "اطلب الآن",
      drawerTitle: "سلة طلبك",
      cartEmptyWa: "سلتك فارغة حالياً. أضف أطباقك المفضلة من المنيو لإرسال الطلب مباشرة عبر واتساب!",
      cartEmptyNoWa: "سلتك فارغة حالياً. أضف أطباقك المفضلة لتجهيز الطلب قبل الاتصال أو إرساله عبر ماسنجر!",
      modeLabel: "طريقة الطلب",
      modeDelivery: "توصيل",
      modePickup: "استلام",
      modeDinein: "في المحل",
      nameLabel: "الاسم",
      namePlaceholder: "مثال: أمين",
      addrFieldLabel: "البلدية والعنوان (الجزائر) *",
      addrPlaceholder: "مثال: درارية / العاشور / حيدرة...",
      addrRequiredErr: "يرجى كتابة البلدية أو العنوان لإتمام طلب التوصيل.",
      notesLabel: "ملاحظات إضافية (اختياري)",
      notesPlaceholder: "مثال: زيادة صوص ثوم، بدون بصل...",
      totalLabel: "المجموع التقديري",
      sendOrderBtn: "إرسال الطلب عبر واتساب",
      callOrderBtnPrefix: "اتصل •",
      messengerOrderBtn: "اطلب عبر ماسنجر",
      noWaNote: "يُنسخ ملخص طلبك تلقائياً للصقه مباشرة في ماسنجر أو قراءته عند الاتصال.",
      clearCartBtn: "تفريغ السلة",
      toastAddedPrefix: "تمت الإضافة:",
      toastEmptyCart: "يرجى إضافة طبق واحد على الأقل إلى السلة قبل الإرسال.",
      toastCopiedCall: "تم نسخ الطلب! جاري فتح الاتصال…",
      toastCopiedMessenger: "تم نسخ الطلب! الصقه في ماسنجر…",
      toastCopyFallback: "جاري فتح ماسنجر…",
      toastCleared: "تم تفريغ السلة.",
      posterCaption: "قائمة أسعار مطعم BIG BOSS food بالدينار الجزائري (DA)"
    }
  };

  // Apply WhatsApp mode immediately before rendering
  const waEnabled = Boolean(CFG.whatsappReady);
  document.documentElement.dataset.wa = waEnabled ? "on" : "off";

  const savedCustomer = loadJSON(CUSTOMER_KEY, {});
  const state = {
    lang: localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "fr",
    activeCat: CFG.categories[0]?.id || "shawarma",
    query: "",
    orderMode: ["delivery", "pickup", "dinein"].includes(savedCustomer.mode) ? savedCustomer.mode : "delivery",
    customerName: typeof savedCustomer.name === "string" ? savedCustomer.name : "",
    customerAddress: typeof savedCustomer.address === "string" ? savedCustomer.address : "",
    cart: loadJSON(CART_KEY, {})
  };

  let scrollSpyObserver = null;
  let revealObserver = null;
  let toastTimer = null;
  let searchTimer = null;
  let lastFocusedTrigger = null;
  let activeDialog = null; // "cart" | "lightbox" | "mobilenav" | null

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : fallback;
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
  }

  function formatDA(amount) {
    return `${amount} DA`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // strip Latin diacritics
      .replace(/[\u064B-\u065F\u0670]/g, "") // strip Arabic tashkeel
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();
  }

  /* ----------------------------------------------------------------------
     Algiers Live Status
     ---------------------------------------------------------------------- */
  function getAlgiersStatus() {
    try {
      const hourStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Algiers",
        hour: "numeric",
        hourCycle: "h23"
      }).format(new Date());
      const hour = parseInt(hourStr, 10);
      if (Number.isNaN(hour)) return "open";
      if (hour === CFG.hours.closeHour - 1) return "closing_soon";
      if (hour >= CFG.hours.openHour || hour < CFG.hours.closeHour) return "open";
      return "closed";
    } catch {
      return "open";
    }
  }

  function updateLiveStatus() {
    const status = getAlgiersStatus();
    const dot = document.getElementById("live-status-dot");
    const text = document.getElementById("live-status-text");
    const t = I18N[state.lang];
    if (!dot || !text) return;

    dot.classList.remove("open", "closing", "closed");
    if (status === "closing_soon") {
      dot.classList.add("closing");
      text.textContent = t.statusClosingSoon;
    } else if (status === "closed") {
      dot.classList.add("closed");
      text.textContent = t.statusClosed;
    } else {
      dot.classList.add("open");
      text.textContent = t.statusOpen;
    }
  }

  /* ----------------------------------------------------------------------
     Toast Notifications
     ---------------------------------------------------------------------- */
  function showToast(msg, duration = 2600) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, duration);
  }

  /* ----------------------------------------------------------------------
     Translations & Link Hydration
     ---------------------------------------------------------------------- */
  function hydrateLinks() {
    const map = {
      "link-facebook": CFG.links.facebook,
      "link-instagram": CFG.links.instagram,
      "link-tiktok": CFG.links.tiktok,
      "link-maps": CFG.links.googleMaps,
      "hero-maps-btn": CFG.links.googleMaps,
      "hero-review-link": CFG.links.googleReview,
      "google-review-btn": CFG.links.googleReview,
      "map-directions-link": CFG.links.googleMaps,
      "bottom-maps-btn": CFG.links.googleMaps,
      "mobile-nav-maps": CFG.links.googleMaps,
      "footer-maps-link": CFG.links.googleMaps,
      "footer-review-link": CFG.links.googleReview,
      "footer-ig": CFG.links.instagram,
      "footer-tt": CFG.links.tiktok,
      "footer-fb": CFG.links.facebook,
      "mnav-instagram": CFG.links.instagram,
      "mnav-tiktok": CFG.links.tiktok,
      "mnav-facebook": CFG.links.facebook,
      "social-card-instagram": CFG.links.instagram,
      "social-card-tiktok": CFG.links.tiktok,
      "social-card-facebook": CFG.links.facebook,
      "contact-messenger-btn": CFG.links.messenger
    };
    Object.entries(map).forEach(([id, href]) => {
      const el = document.getElementById(id);
      if (el && href) el.href = href;
    });

    const waHref = `https://wa.me/${CFG.whatsappNumber}`;
    ["hero-whatsapp-btn", "contact-whatsapp-btn", "floating-whatsapp"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = waHref;
    });

    ["hero-call-btn", "contact-call-btn", "bottom-call-btn", "mobile-nav-call"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = CFG.phoneHref;
    });

    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function applyTranslations() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t[key] !== undefined) el.placeholder = t[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (t[key] !== undefined) el.setAttribute("aria-label", t[key]);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === state.lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    updateLiveStatus();
    renderCategoryTabs();
    renderMenuGroups();
    applySearchFilter();
    renderCart();
    syncModePills();
  }

  /* ----------------------------------------------------------------------
     Sticky Category Tabs & Scrollspy
     ---------------------------------------------------------------------- */
  function renderCategoryTabs() {
    const container = document.getElementById("category-tabs");
    if (!container) return;
    container.innerHTML = CFG.categories
      .map((cat) => {
        const label = state.lang === "ar" ? (cat.shortAr || cat.ar) : (cat.shortFr || cat.fr);
        const isActive = cat.id === state.activeCat;
        return `<button type="button" class="cat-tab${isActive ? " active" : ""}" role="tab" aria-selected="${isActive}" data-cat="${cat.id}">${escapeHtml(label)}</button>`;
      })
      .join("");
  }

  function setActiveTab(catId, shouldScrollTab = true) {
    if (!catId) return;
    state.activeCat = catId;
    const tabsEl = document.getElementById("category-tabs");
    if (!tabsEl) return;
    let activeBtn = null;
    tabsEl.querySelectorAll(".cat-tab").forEach((btn) => {
      const isMatch = btn.dataset.cat === catId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
      if (isMatch) activeBtn = btn;
    });

    if (activeBtn && shouldScrollTab) {
      const tabsRect = tabsEl.getBoundingClientRect();
      const tabRect = activeBtn.getBoundingClientRect();
      const delta = tabRect.left + tabRect.width / 2 - (tabsRect.left + tabsRect.width / 2);
      tabsEl.scrollBy({ left: delta, behavior: "smooth" });
    }
  }

  function setupScrollSpy() {
    if (scrollSpyObserver) scrollSpyObserver.disconnect();
    const groups = document.querySelectorAll(".menu-group");
    if (!groups.length || !("IntersectionObserver" in window)) return;

    scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        if (state.query.trim()) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.dataset.catId;
          if (id && id !== state.activeCat) {
            setActiveTab(id, true);
          }
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 }
    );

    groups.forEach((group) => scrollSpyObserver.observe(group));
  }

  /* ----------------------------------------------------------------------
     Grouped Menu Rendering & Zero-Rerender Item Controls
     ---------------------------------------------------------------------- */
  function buildItemControlHtml(itemId, qty) {
    const t = I18N[state.lang];
    if (qty > 0) {
      return `
        <div class="qty-control">
          <button type="button" class="qty-btn" data-cart-dec="${itemId}" aria-label="${escapeHtml(t.ariaDec)}">−</button>
          <span class="qty-val">${qty}</span>
          <button type="button" class="qty-btn" data-cart-inc="${itemId}" aria-label="${escapeHtml(t.ariaInc)}">+</button>
        </div>
      `;
    }
    return `<button type="button" class="add-btn" data-cart-inc="${itemId}">${escapeHtml(t.addBtn)}</button>`;
  }

  function renderMenuGroups() {
    const container = document.getElementById("menu-groups");
    if (!container) return;
    const t = I18N[state.lang];

    container.innerHTML = CFG.categories
      .map((cat) => {
        const items = CFG.menuItems.filter((item) => item.category === cat.id);
        const unit = items.length === 1 ? t.countItemsSingular : t.countItemsPlural;

        const cardsHtml = items
          .map((item) => {
            const copy = item[state.lang];
            const qty = state.cart[item.id] || 0;
            const badges = [];
            if (item.popular) badges.push(`<span class="item-tag">${escapeHtml(t.badgePopular)}</span>`);
            if (item.tag === "sport") badges.push(`<span class="item-tag tag-sport">${escapeHtml(t.badgeSport)}</span>`);
            const searchBlob = normalizeText(
              `${item.fr.name} ${item.fr.desc} ${item.ar.name} ${item.ar.desc} ${cat.fr} ${cat.ar}`
            );

            return `
              <article class="menu-item" data-item-id="${item.id}" data-search-text="${escapeHtml(searchBlob)}">
                <div class="menu-item-info">
                  <h4 class="menu-item-title">${escapeHtml(copy.name)}</h4>
                  ${badges.length ? `<div class="menu-item-badges">${badges.join("")}</div>` : ""}
                  <p class="menu-item-desc">${escapeHtml(copy.desc)}</p>
                </div>
                <div class="menu-item-action">
                  <span class="menu-item-price"><span dir="ltr" class="ltr-num">${formatDA(item.price)}</span></span>
                  <div data-item-control="${item.id}">
                    ${buildItemControlHtml(item.id, qty)}
                  </div>
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <section class="menu-group" id="cat-${cat.id}" data-cat-id="${cat.id}" aria-labelledby="heading-${cat.id}">
            <div class="menu-group-header">
              <img src="${cat.image}" alt="${escapeHtml(cat[state.lang])}" class="menu-group-thumb" width="50" height="50" />
              <div class="menu-group-meta">
                <h3 class="menu-group-title" id="heading-${cat.id}">${escapeHtml(cat[state.lang])}</h3>
                <span class="menu-group-count">${items.length} ${escapeHtml(unit)}</span>
              </div>
            </div>
            <div class="menu-grid">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    setupScrollSpy();
  }

  function updateItemControl(itemId) {
    const slot = document.querySelector(`[data-item-control="${itemId}"]`);
    if (!slot) return;
    slot.innerHTML = buildItemControlHtml(itemId, state.cart[itemId] || 0);
  }

  function applySearchFilter() {
    const q = normalizeText(state.query);
    const clearBtn = document.getElementById("menu-search-clear");
    const countEl = document.getElementById("menu-search-count");
    const emptyEl = document.getElementById("menu-empty-state");
    const t = I18N[state.lang];

    if (clearBtn) clearBtn.hidden = !state.query.length;

    let visibleCount = 0;
    document.querySelectorAll(".menu-group").forEach((group) => {
      let groupVisible = 0;
      group.querySelectorAll(".menu-item").forEach((card) => {
        const hay = card.dataset.searchText || "";
        const match = !q || hay.includes(q);
        card.hidden = !match;
        if (match) {
          groupVisible++;
          visibleCount++;
        }
      });
      group.hidden = groupVisible === 0;
    });

    if (emptyEl) emptyEl.hidden = visibleCount > 0;

    if (countEl) {
      if (q) {
        countEl.hidden = false;
        const unit = visibleCount === 1 ? t.searchResultsSingular : t.searchResultsPlural;
        countEl.textContent = `${visibleCount} ${unit}`;
      } else {
        countEl.hidden = true;
        countEl.textContent = "";
      }
    }
  }

  function clearSearch() {
    const input = document.getElementById("menu-search");
    state.query = "";
    if (input) input.value = "";
    applySearchFilter();
  }

  /* ----------------------------------------------------------------------
     Cart State & UI
     ---------------------------------------------------------------------- */
  function getCartStats() {
    let count = 0;
    let total = 0;
    const rows = [];
    for (const [id, qty] of Object.entries(state.cart)) {
      if (!qty || qty <= 0) continue;
      const item = CFG.menuItems.find((m) => m.id === id);
      if (!item) continue;
      count += qty;
      total += item.price * qty;
      rows.push({ item, qty, subtotal: item.price * qty });
    }
    return { count, total, rows };
  }

  function triggerBump(el) {
    if (!el) return;
    el.classList.remove("bump");
    void el.offsetWidth; // restart keyframe
    el.classList.add("bump");
  }

  function renderCart(didIncrease = false) {
    const t = I18N[state.lang];
    const { count, total, rows } = getCartStats();

    // Header badge (desktop)
    const headerBadge = document.getElementById("header-cart-count");
    if (headerBadge) {
      headerBadge.textContent = String(count);
      if (didIncrease) triggerBump(headerBadge);
    }

    // Drawer total
    const totalEl = document.getElementById("cart-total-amount");
    if (totalEl) {
      totalEl.innerHTML = `<span dir="ltr" class="ltr-num">${formatDA(total)}</span>`;
    }

    // Mobile bottom bar Order button
    const bottomBtn = document.getElementById("bottom-order-btn");
    const bottomLabel = document.getElementById("bottom-order-label");
    const bottomMeta = document.getElementById("bottom-order-meta");
    const bottomCount = document.getElementById("bottom-order-count");
    const bottomTotal = document.getElementById("bottom-order-total");
    if (bottomBtn && bottomLabel && bottomMeta && bottomCount && bottomTotal) {
      const hasItems = count > 0;
      bottomBtn.classList.toggle("has-items", hasItems);
      bottomLabel.hidden = hasItems;
      bottomMeta.hidden = !hasItems;
      if (hasItems) {
        bottomCount.textContent = String(count);
        bottomTotal.textContent = formatDA(total);
        if (didIncrease) triggerBump(bottomBtn);
      }
    }

    // Drawer items
    const container = document.getElementById("cart-items-container");
    if (!container) return;

    if (rows.length === 0) {
      const emptyMsg = waEnabled ? t.cartEmptyWa : t.cartEmptyNoWa;
      container.innerHTML = `<div class="cart-empty">${escapeHtml(emptyMsg)}</div>`;
      return;
    }

    container.innerHTML = `<div class="cart-items">${rows
      .map(({ item, qty, subtotal }) => {
        const name = item[state.lang].name;
        return `
          <div class="cart-row">
            <div class="cart-row-info">
              <div class="cart-row-name">${escapeHtml(name)}</div>
              <div class="cart-row-sub"><span dir="ltr" class="ltr-num">${qty} × ${item.price} DA = ${subtotal} DA</span></div>
            </div>
            <div class="qty-control">
              <button type="button" class="qty-btn" data-cart-dec="${item.id}" aria-label="${escapeHtml(t.ariaDec)}">−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-cart-inc="${item.id}" aria-label="${escapeHtml(t.ariaInc)}">+</button>
            </div>
          </div>
        `;
      })
      .join("")}</div>`;
  }

  function updateItemQty(id, delta) {
    const item = CFG.menuItems.find((m) => m.id === id);
    if (!item) return;
    const prev = state.cart[id] || 0;
    const next = prev + delta;
    if (next <= 0) {
      delete state.cart[id];
    } else {
      state.cart[id] = next;
    }
    saveJSON(CART_KEY, state.cart);
    updateItemControl(id);
    renderCart(delta > 0);
    if (delta > 0) {
      showToast(`${I18N[state.lang].toastAddedPrefix} ${item[state.lang].name}`);
    }
  }

  /* ----------------------------------------------------------------------
     Accessible Dialogs, Focus Trap & Scroll Lock
     ---------------------------------------------------------------------- */
  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null && !el.hidden);
  }

  function trapFocus(e, container) {
    if (e.key !== "Tab") return;
    const items = getFocusable(container);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openCart(triggerEl) {
    closeMobileNav(false);
    lastFocusedTrigger = triggerEl || document.activeElement;
    activeDialog = "cart";
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    drawer?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
    backdrop?.classList.add("open");
    document.body.classList.add("scroll-locked");
    setTimeout(() => {
      document.getElementById("close-cart-btn")?.focus();
    }, 60);
  }

  function closeCart(restoreFocus = true) {
    if (activeDialog === "cart") activeDialog = null;
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    drawer?.classList.remove("open");
    drawer?.setAttribute("aria-hidden", "true");
    backdrop?.classList.remove("open");
    document.body.classList.remove("scroll-locked");
    if (restoreFocus && lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  function openLightbox(src, caption, triggerEl) {
    lastFocusedTrigger = triggerEl || document.activeElement;
    activeDialog = "lightbox";
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !img || !cap) return;
    img.src = src;
    img.alt = caption || CFG.brandName;
    cap.textContent = caption || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("scroll-locked");
    setTimeout(() => {
      document.getElementById("lightbox-close")?.focus();
    }, 40);
  }

  function closeLightbox(restoreFocus = true) {
    if (activeDialog === "lightbox") activeDialog = null;
    const lb = document.getElementById("lightbox");
    lb?.classList.remove("open");
    lb?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("scroll-locked");
    if (restoreFocus && lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  function toggleMobileNav() {
    const mobileNav = document.getElementById("mobile-nav");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (!mobileNav || !toggle) return;
    const willOpen = !mobileNav.classList.contains("open");
    if (willOpen) {
      closeCart(false);
      activeDialog = "mobilenav";
      mobileNav.classList.add("open");
      mobileNav.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("scroll-locked");
    } else {
      closeMobileNav(true);
    }
  }

  function closeMobileNav(restoreFocus = false) {
    const mobileNav = document.getElementById("mobile-nav");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (activeDialog === "mobilenav") activeDialog = null;
    mobileNav?.classList.remove("open");
    mobileNav?.setAttribute("aria-hidden", "true");
    toggle?.setAttribute("aria-expanded", "false");
    if (activeDialog === null) {
      document.body.classList.remove("scroll-locked");
    }
    if (restoreFocus) toggle?.focus();
  }

  /* ----------------------------------------------------------------------
     Order Form Persistence, Validation & Submission (WA + Call/Messenger)
     ---------------------------------------------------------------------- */
  function saveCustomer() {
    saveJSON(CUSTOMER_KEY, {
      name: state.customerName,
      address: state.customerAddress,
      mode: state.orderMode
    });
  }

  function syncModePills() {
    document.querySelectorAll(".mode-pill").forEach((pill) => {
      const active = pill.dataset.mode === state.orderMode;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-checked", String(active));
    });
    const addrField = document.getElementById("address-field");
    if (addrField) addrField.hidden = state.orderMode !== "delivery";
    if (state.orderMode !== "delivery") clearAddressError();
  }

  function clearAddressError() {
    const input = document.getElementById("customer-address");
    const err = document.getElementById("address-error");
    input?.removeAttribute("aria-invalid");
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
  }

  function showAddressError() {
    const input = document.getElementById("customer-address");
    const err = document.getElementById("address-error");
    if (err) {
      err.textContent = I18N[state.lang].addrRequiredErr;
      err.hidden = false;
    }
    if (input) {
      input.setAttribute("aria-invalid", "true");
      input.focus();
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function validateOrder() {
    const t = I18N[state.lang];
    const { count } = getCartStats();
    if (count === 0) {
      showToast(t.toastEmptyCart);
      return false;
    }
    if (state.orderMode === "delivery" && !state.customerAddress.trim()) {
      showAddressError();
      return false;
    }
    clearAddressError();
    return true;
  }

  function buildOrderMessage() {
    const { total, rows } = getCartStats();
    const notes = document.getElementById("customer-notes")?.value.trim() || "";
    const name = state.customerName.trim();
    const address = state.customerAddress.trim();

    const modeLabels = {
      delivery: state.lang === "ar" ? "توصيل (Livraison)" : "Livraison (Alger)",
      pickup: state.lang === "ar" ? "استلام من المحل (À emporter)" : "À emporter (Draria)",
      dinein: state.lang === "ar" ? "الأكل في المحل (Sur place)" : "Sur place (Draria)"
    };

    const lines = [];
    if (state.lang === "ar") {
      lines.push("👑 *طلب جديد — BIG BOSS food (درارية)*");
      lines.push("");
      rows.forEach(({ item, qty, subtotal }) => {
        lines.push(`• ${qty}× ${item.ar.name} (${item.fr.name}) — ${formatDA(subtotal)}`);
      });
      lines.push("");
      lines.push(`💰 المجموع التقديري: ${formatDA(total)}`);
      lines.push(`📦 طريقة الطلب: ${modeLabels[state.orderMode]}`);
      if (name) lines.push(`👤 الاسم: ${name}`);
      if (state.orderMode === "delivery" && address) lines.push(`📍 العنوان: ${address}`);
      if (notes) lines.push(`📝 ملاحظات: ${notes}`);
    } else {
      lines.push("👑 Nouvelle Commande — BIG BOSS food (Draria)");
      lines.push("");
      rows.forEach(({ item, qty, subtotal }) => {
        lines.push(`• ${qty}× ${item.fr.name} — ${formatDA(subtotal)}`);
      });
      lines.push("");
      lines.push(`💰 Total estimé : ${formatDA(total)}`);
      lines.push(`📦 Mode : ${modeLabels[state.orderMode]}`);
      if (name) lines.push(`👤 Nom : ${name}`);
      if (state.orderMode === "delivery" && address) lines.push(`📍 Adresse : ${address}`);
      if (notes) lines.push(`📝 Remarques : ${notes}`);
    }

    return lines.join("\n");
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fall through to textarea fallback
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function handleWhatsAppOrder() {
    if (!validateOrder()) return;
    const url = `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(buildOrderMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleCallOrder() {
    if (!validateOrder()) return;
    await copyText(buildOrderMessage());
    showToast(I18N[state.lang].toastCopiedCall);
    setTimeout(() => {
      window.location.href = CFG.phoneHref;
    }, 220);
  }

  async function handleMessengerOrder() {
    if (!validateOrder()) return;
    const copied = await copyText(buildOrderMessage());
    showToast(copied ? I18N[state.lang].toastCopiedMessenger : I18N[state.lang].toastCopyFallback, 3200);
    setTimeout(() => {
      window.open(CFG.links.messenger, "_blank", "noopener,noreferrer");
    }, 320);
  }

  /* ----------------------------------------------------------------------
     Header Scroll Shadow & Reveal Animations
     ---------------------------------------------------------------------- */
  function setupHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function setupReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    els.forEach((el) => revealObserver.observe(el));
  }

  /* ----------------------------------------------------------------------
     Event Binding
     ---------------------------------------------------------------------- */
  function bindEvents() {
    // Hydrate saved customer inputs
    const nameInput = document.getElementById("customer-name");
    const addrInput = document.getElementById("customer-address");
    if (nameInput && state.customerName) nameInput.value = state.customerName;
    if (addrInput && state.customerAddress) addrInput.value = state.customerAddress;

    nameInput?.addEventListener("input", (e) => {
      state.customerName = e.target.value;
      saveCustomer();
    });

    addrInput?.addEventListener("input", (e) => {
      state.customerAddress = e.target.value;
      if (state.customerAddress.trim()) clearAddressError();
      saveCustomer();
    });

    // Language switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang === state.lang) return;
        state.lang = btn.dataset.lang;
        localStorage.setItem(LANG_KEY, state.lang);
        applyTranslations();
      });
    });

    // Sticky Category Tabs click
    document.getElementById("category-tabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      const catId = btn.dataset.cat;
      if (state.query.trim()) clearSearch();
      setActiveTab(catId, true);
      document.getElementById(`cat-${catId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Specialty jump links
    document.querySelectorAll("[data-jump-cat]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const catId = link.getAttribute("data-jump-cat");
        if (!catId) return;
        const target = document.getElementById(`cat-${catId}`);
        if (!target) return;
        e.preventDefault();
        if (state.query.trim()) clearSearch();
        setActiveTab(catId, true);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Live Search (debounced 120ms)
    document.getElementById("menu-search")?.addEventListener("input", (e) => {
      state.query = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(applySearchFilter, 120);
    });

    document.getElementById("menu-search-clear")?.addEventListener("click", () => {
      clearSearch();
      document.getElementById("menu-search")?.focus();
    });

    document.getElementById("reset-search-btn")?.addEventListener("click", clearSearch);

    // Cart +/- delegation
    document.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-cart-inc]");
      if (inc) {
        updateItemQty(inc.getAttribute("data-cart-inc"), 1);
        return;
      }
      const dec = e.target.closest("[data-cart-dec]");
      if (dec) {
        updateItemQty(dec.getAttribute("data-cart-dec"), -1);
      }
    });

    // Open/Close Cart
    document.getElementById("open-cart-btn")?.addEventListener("click", (e) => openCart(e.currentTarget));
    document.getElementById("bottom-order-btn")?.addEventListener("click", (e) => {
      const { count } = getCartStats();
      if (count > 0) {
        openCart(e.currentTarget);
      } else {
        document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    document.getElementById("close-cart-btn")?.addEventListener("click", () => closeCart(true));
    document.getElementById("drawer-backdrop")?.addEventListener("click", () => closeCart(true));

    // Order mode pills (radiogroup)
    document.querySelectorAll(".mode-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.orderMode = pill.dataset.mode;
        syncModePills();
        saveCustomer();
      });
    });

    // Order action buttons
    document.getElementById("send-whatsapp-order")?.addEventListener("click", handleWhatsAppOrder);
    document.getElementById("call-order-btn")?.addEventListener("click", handleCallOrder);
    document.getElementById("send-messenger-order")?.addEventListener("click", handleMessengerOrder);

    document.getElementById("clear-cart-btn")?.addEventListener("click", () => {
      const hadItems = getCartStats().count > 0;
      const oldIds = Object.keys(state.cart);
      state.cart = {};
      saveJSON(CART_KEY, state.cart);
      oldIds.forEach(updateItemControl);
      renderCart(false);
      clearAddressError();
      if (hadItems) showToast(I18N[state.lang].toastCleared);
    });

    // Mobile Nav overlay
    document.getElementById("mobile-menu-toggle")?.addEventListener("click", toggleMobileNav);
    document.getElementById("mobile-nav")?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => closeMobileNav(false));
    });

    // Lightbox (bilingual captions)
    document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-lightbox-key");
        const caption = key ? I18N[state.lang][key] : "";
        openLightbox(btn.getAttribute("data-lightbox-src"), caption, btn);
      });
    });
    document.getElementById("open-poster-btn")?.addEventListener("click", (e) => {
      openLightbox("assets/images/menu-poster.webp", I18N[state.lang].posterCaption, e.currentTarget);
    });
    document.getElementById("lightbox-close")?.addEventListener("click", () => closeLightbox(true));
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox(true);
    });

    // Escape & Focus Trap
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (activeDialog === "lightbox") closeLightbox(true);
        else if (activeDialog === "cart") closeCart(true);
        else if (activeDialog === "mobilenav") closeMobileNav(true);
        return;
      }
      if (activeDialog === "cart") {
        trapFocus(e, document.getElementById("cart-drawer"));
      } else if (activeDialog === "lightbox") {
        trapFocus(e, document.getElementById("lightbox"));
      }
    });
  }

  // Boot
  hydrateLinks();
  bindEvents();
  applyTranslations();
  setupHeaderScroll();
  setupReveals();
  setInterval(updateLiveStatus, 60000);
})();
