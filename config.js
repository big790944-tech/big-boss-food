/**
 * BIG BOSS food — Configuration & Bilingual Menu Data (FR / AR)
 * Edit this single file to update the domain, phone number, social links, or menu prices.
 *
 * ▶ WhatsApp switch: while the WhatsApp number is not active yet, keep `whatsappReady: false`.
 *   The site then uses phone calls + Facebook Messenger for orders.
 *   When WhatsApp is ready, set `whatsappReady: true` (and update `whatsappNumber` if it changes).
 */
window.BIG_BOSS_CONFIG = {
  brandName: "BIG BOSS food",
  domain: "https://bigbossfooddz.com",
  phoneDisplay: "0564 43 76 67",
  phoneHref: "tel:+213564437667",
  whatsappReady: false,
  whatsappNumber: "213564437667",
  socialHandle: "@bigbossfood.draria",
  address: {
    fr: "Cité Draria, P263+P6F, Draria 16050, Alger",
    ar: "حي درارية، P263+P6F، درارية 16050، الجزائر العاصمة",
    landmarksFr: "À côté de Supérette Shoping L'affaire & Linens Home — En face de CORNER Home Center",
    landmarksAr: "بجوار سوبيرات Shoping L'affaire و Linens Home — مقابل CORNER Home Center"
  },
  coordinates: {
    lat: 36.711806,
    lng: 3.003056,
    plusCode: "P263+P6F Draria"
  },
  hours: {
    openHour: 11,   // 11:00 AM
    closeHour: 4,   // 04:00 AM (next day)
    displayFr: "Tous les jours : 11h00 – 04h00",
    displayAr: "يومياً من 11:00 صباحاً حتى 04:00 فجراً"
  },
  links: {
    googleMaps: "https://maps.app.goo.gl/pitJMNWRQcFo56B3A",
    googleReview: "https://g.page/r/CbNHWRfu_0GXEBM/review",
    facebook: "https://www.facebook.com/bigbossfood.draria",
    instagram: "https://www.instagram.com/bigbossfood.draria/",
    tiktok: "https://www.tiktok.com/@bigbossfood.draria",
    messenger: "https://m.me/bigbossfood.draria"
  },
  // Each category has a short label (for the sticky tabs) and an illustrative photo.
  categories: [
    { id: "shawarma", fr: "Assiettes Shawarma", ar: "صحون الشاورما", shortFr: "Shawarma", shortAr: "شاورما", image: "assets/images/shawarma-plate.webp" },
    { id: "plats", fr: "Nos Plats", ar: "الأطباق الرئيسية", shortFr: "Plats", shortAr: "أطباق", image: "assets/images/plat-poulet-riz.webp" },
    { id: "sandwichs", fr: "Nos Sandwichs", ar: "السندويتشات", shortFr: "Sandwichs", shortAr: "سندويتشات", image: "assets/images/sandwich-wrap.webp" },
    { id: "pizzas", fr: "Nos Pizzas", ar: "البيتزا", shortFr: "Pizzas", shortAr: "بيتزا", image: "assets/images/pizza-3-fromages.webp" },
    { id: "entrees", fr: "Accompagnements & Entrées", ar: "المقبلات والمرافقات", shortFr: "Entrées", shortAr: "مقبلات", image: "assets/images/meze-platter.webp" }
  ],
  menuItems: [
    // --- Nos Assiettes Shawarma ---
    {
      id: "assiette-shawarma-viande",
      category: "shawarma",
      price: 1100,
      popular: true,
      fr: { name: "Assiette Shawarma Viande", desc: "Viande marinée et grillée à la broche, frites dorées, salade fraîche, sauce ail & pain chaud." },
      ar: { name: "صحن شاورما لحم", desc: "شرائح لحم شاورما متبلة ومشوية على الأصول مع بطاطس مقرمشة وسلطة طازجة وصوص ثوم." }
    },
    {
      id: "assiette-shawarma-mixte",
      category: "shawarma",
      price: 1000,
      popular: true,
      fr: { name: "Assiette Shawarma Mixte", desc: "Le meilleur des deux mondes : duo généreux viande & poulet, frites croustillantes et accompagnements." },
      ar: { name: "صحن شاورما ميكست", desc: "تشكيلة سخية تجمع شاورما اللحم والدجاج مع البطاطس المقرمشة والسلطة والصوصات." }
    },
    {
      id: "assiette-shawarma-poulet",
      category: "shawarma",
      price: 900,
      popular: true,
      fr: { name: "Assiette Shawarma Poulet", desc: "Émincés de poulet dorés et fondants, servis généreusement avec frites, crudités et sauce maison." },
      ar: { name: "صحن شاورما دجاج", desc: "شاورما دجاج طرية ومحمصة بإتقان مع بطاطس مقلية وسلطة طازجة وصوص خاص." }
    },
    {
      id: "assiette-arabi-viande",
      category: "shawarma",
      price: 800,
      fr: { name: "Assiette Arabi Viande", desc: "Rouleaux de shawarma viande toastés et tranchés façon arabi, frites, cornichons et sauce ail." },
      ar: { name: "صحن شاورما عربي لحم", desc: "شاورما لحم محمصة ومقطعة على الطريقة العربية مع بطاطس ومخلل وصوص الثوم." }
    },
    {
      id: "assiette-arabi-mixte",
      category: "shawarma",
      price: 700,
      fr: { name: "Assiette Arabi Mixte", desc: "Assortiment arabi viande & poulet bien toasté, servi chaud avec frites et sauce crémeuse." },
      ar: { name: "صحن شاورما عربي ميكست", desc: "شاورما عربي مشكل لحم ودجاج محمص وساخن مع البطاطس والصوص الكريمي." }
    },
    {
      id: "assiette-arabi-poulet",
      category: "shawarma",
      price: 600,
      fr: { name: "Assiette Arabi Poulet", desc: "Shawarma poulet roulée, grillée et découpée en bouchées savoureuses avec frites et sauce ail." },
      ar: { name: "صحن شاورما عربي دجاج", desc: "شاورما دجاج عربي مقرمشة ولذيذة مع البطاطس وصوص الثوم الأصلي." }
    },

    // --- Nos Plats ---
    {
      id: "assiette-supreme",
      category: "plats",
      price: 900,
      popular: true,
      fr: { name: "Assiette Suprême", desc: "Notre plat signature : poulet cuisiné sauce crémeuse riche, garniture complète et saveur inoubliable." },
      ar: { name: "صحن سوبريم (Suprême)", desc: "طبقنا المميز بقطع الدجاج والصوص الكريمي الغني مع التشكيلة الكاملة." }
    },
    {
      id: "assiette-viande-riz",
      category: "plats",
      price: 800,
      tag: "sport",
      fr: { name: "Assiette Viande + Riz", desc: "Viande tendre grillée servie avec riz parfumé et salade — idéal pour un repas riche en protéines." },
      ar: { name: "صحن لحم + أرز", desc: "لحم مشوي طري مع أرز متبل وسلطة طازجة — خيار مثالي ومشبع بعد التمرين." }
    },
    {
      id: "assiette-poulet-riz",
      category: "plats",
      price: 800,
      tag: "sport",
      popular: true,
      fr: { name: "Assiette Poulet + Riz", desc: "Filets de poulet dorés accompagnés d'un riz savoureux — le favori des sportifs et des amateurs d'équilibre." },
      ar: { name: "صحن دجاج + أرز", desc: "شرائح دجاج مشوية مع أرز شهي — الوجبة المفضلة للرياضيين ومحبي الأكل المتوازن." }
    },
    {
      id: "assiette-crispy",
      category: "plats",
      price: 800,
      fr: { name: "Assiette Crispy", desc: "Morceaux de poulet panés ultra-croustillants servis avec frites, salade et sauces." },
      ar: { name: "صحن كريسبي (Crispy)", desc: "قطع دجاج مقرمشة ذهبية مع بطاطس مقلية وسلطة وصوصات شهية." }
    },
    {
      id: "assiette-mexicain",
      category: "plats",
      price: 800,
      fr: { name: "Assiette Mexicain", desc: "Émincés sautés aux épices mexicaines relevées, poivrons fondants et garniture gourmande." },
      ar: { name: "صحن مكسيكان (Mexicain)", desc: "دجاج متبل بالتوابل المكسيكية الشهية والفلفل مع التشكيلة الجانبية الكاملة." }
    },
    {
      id: "assiette-fajitas",
      category: "plats",
      price: 800,
      fr: { name: "Assiette Fajitas", desc: "Lamelles marinées saisies à la plancha avec légumes croquants, épices douces et frites." },
      ar: { name: "صحن فاهيتا (Fajitas)", desc: "شرائح متبلة مشوية على الصاج مع خضار طازجة وتوابل لذيذة وبطاطس." }
    },
    {
      id: "boulgour",
      category: "plats",
      price: 250,
      fr: { name: "Boulgour", desc: "Portion de boulgour cuisiné façon orientale, parfumé et léger." },
      ar: { name: "برغل", desc: "صحن برغل مطبوخ على الطريقة الشرقية الأصيلة بطعم شهي." }
    },
    {
      id: "riz",
      category: "plats",
      price: 200,
      fr: { name: "Riz", desc: "Portion de riz blanc parfumé, parfait en accompagnement de vos plats." },
      ar: { name: "أرز", desc: "صحن أرز متبل وساخن كإضافة رائعة مع أطباقك المفضلة." }
    },

    // --- Nos Sandwichs ---
    {
      id: "shawarma-viande",
      category: "sandwichs",
      price: 500,
      popular: true,
      fr: { name: "Shawarma Viande", desc: "Viande tendre grillée à la broche, sauce ail, crudités et pain libanais toasté." },
      ar: { name: "سندويتش شاورما لحم", desc: "شاورما لحم طرية ومتبلة مع صوص الثوم والمخللات في خبز محمص." }
    },
    {
      id: "sandwich-supreme",
      category: "sandwichs",
      price: 400,
      fr: { name: "Suprême", desc: "Sandwich généreux au poulet suprême fondant et sauce crémeuse maison." },
      ar: { name: "سندويتش سوبريم", desc: "سندويتش غني بحشوة الدجاج السوبريم والصوص الكريمي اللذيذ." }
    },
    {
      id: "shawarma-poulet",
      category: "sandwichs",
      price: 350,
      popular: true,
      fr: { name: "Shawarma Poulet", desc: "Notre best-seller à 350 DA : poulet doré, frites, sauce ail maison et pain bien doré." },
      ar: { name: "سندويتش شاورما دجاج", desc: "الأكثر طلباً بـ 350 دج: دجاج شاورما ذهبي وبطاطس وصوص ثوم في خبز محمص." }
    },
    {
      id: "sandwich-crispy",
      category: "sandwichs",
      price: 350,
      fr: { name: "Crispy", desc: "Poulet pané croustillant, fromage fondant, laitue fraîche et sauce gourmande." },
      ar: { name: "سندويتش كريسبي", desc: "دجاج كريسبي مقرمش مع الجبن الذائب والخس والصوص اللذيذ." }
    },
    {
      id: "sandwich-mexicain",
      category: "sandwichs",
      price: 350,
      fr: { name: "Mexicain", desc: "Poulet épicé façon mexicaine, légumes sautés et sauce relevée." },
      ar: { name: "سندويتش مكسيكان", desc: "حشوة الدجاج المكسيكي المتبل مع الخضار والصوص الشهي." }
    },
    {
      id: "burger",
      category: "sandwichs",
      price: 250,
      fr: { name: "Burger", desc: "Pain brioché moelleux, steak savoureux, fromage fondant et sauce burger à prix mini." },
      ar: { name: "برغر (Burger)", desc: "برغر طري ولذيذ بالجبن والصوص الخاص بسعر اقتصادي رائع." }
    },
    {
      id: "la-piece-seule",
      category: "sandwichs",
      price: 250,
      fr: { name: "La Pièce Seule", desc: "Format pratique et gourmand pour une petite faim rapide à toute heure." },
      ar: { name: "قطعة لوحدها (La Pièce)", desc: "خيار خفيف وسريع ولذيذ في أي وقت من اليوم أو الليل." }
    },

    // --- Nos Pizzas ---
    {
      id: "pizza-3-fromages",
      category: "pizzas",
      price: 700,
      popular: true,
      fr: { name: "Pizza 3 Fromages", desc: "Pâte fine dorée au four, généreux trio de fromages fondants et herbes aromatiques." },
      ar: { name: "بيتزا 3 أجبان", desc: "عجينة خفيفة مقرمشة مغطاة بتشكيلة غنية من 3 أنواع جبن ذائب وأعشاب عطرية." }
    },
    {
      id: "pizza-thon",
      category: "pizzas",
      price: 650,
      popular: true,
      fr: { name: "Pizza Thon", desc: "Sauce tomate maison, thon savoureux, fromage fondant et olives." },
      ar: { name: "بيتزا تونة", desc: "صلصة طماطم طازجة مع التونة اللذيذة والجبن الذائب والزيتون." }
    },
    {
      id: "pizza-poulet-fume",
      category: "pizzas",
      price: 650,
      fr: { name: "Pizza Poulet Fumé", desc: "Saveur boisée irrésistible de poulet fumé sur lit de fromage fondant." },
      ar: { name: "بيتزا دجاج مدخن", desc: "نكهة الدجاج المدخن الرائعة فوق طبقة سخية من الجبن الذائب." }
    },
    {
      id: "pizza-viande",
      category: "pizzas",
      price: 600,
      fr: { name: "Pizza Viande", desc: "Viande hachée assaisonnée, sauce tomate mijotée, fromage fondant et origan." },
      ar: { name: "بيتزا لحم", desc: "لحم مفروم متبل بإتقان مع صلصة الطماطم والجبن الذائب والزعتر." }
    },
    {
      id: "pizza-poulet",
      category: "pizzas",
      price: 600,
      fr: { name: "Pizza Poulet", desc: "Morceaux de poulet mariné grillé, fromage fondant et sauce tomate maison." },
      ar: { name: "بيتزا دجاج", desc: "قطع دجاج مشوي متبل مع الجبن الذائب وصلصة الطماطم الطازجة." }
    },
    {
      id: "pizza-vegetarienne",
      category: "pizzas",
      price: 550,
      fr: { name: "Pizza Végétarienne", desc: "Légumes frais de saison croquants, olives, sauce tomate et fromage fondant." },
      ar: { name: "بيتزا خضار", desc: "تشكيلة خضار طازجة وزيتون مع صلصة الطماطم والجبن الذائب." }
    },
    {
      id: "pizza-merguez",
      category: "pizzas",
      price: 500,
      fr: { name: "Pizza Merguez", desc: "Merguez grillées savoureuses, sauce tomate épicée et fromage gratiné." },
      ar: { name: "بيتزا مرقاز", desc: "مرقاز مشوي شهي مع صلصة الطماطم والجبن المحمر في الفرن." }
    },
    {
      id: "pizza-simple",
      category: "pizzas",
      price: 350,
      popular: true,
      fr: { name: "Pizza Simple", desc: "La classique incontournable à 350 DA : pâte fraîche, sauce tomate maison, fromage et olives." },
      ar: { name: "بيتزا سامبل", desc: "الكلاسيكية المحبوبة بـ 350 دج فقط: عجينة طازجة وصلصة طماطم وجبن وزيتون." }
    },

    // --- Nos Accompagnements & Entrées (deduplicated cleanly!) ---
    {
      id: "assiette-mixte-grande",
      category: "entrees",
      price: 700,
      popular: true,
      fr: { name: "Assiette Mixte (Grande)", desc: "Grand plateau d'entrées orientales à partager : houmous, moutabbalat, feuilles de vigne et spécialités." },
      ar: { name: "صحن مقبلات مشكل (كبير)", desc: "تشكيلة مقبلات شرقية فاخرة وكبيرة للمشاركة: متبلات، حمص، ورق عنب وأصناف طازجة." }
    },
    {
      id: "falafel-assiette",
      category: "entrees",
      price: 450,
      fr: { name: "Falafel (Assiette)", desc: "Assiette généreuse de falafels croustillants aux herbes fraîches avec crudités et sauce." },
      ar: { name: "صحن فلافل", desc: "صحن مشبع من الفلافل المقرمشة بالأعشاب الطازجة مع الخضار والصوص." }
    },
    {
      id: "assiette-mixte-petite",
      category: "entrees",
      price: 400,
      fr: { name: "Assiette Mixte (Petite)", desc: "Assortiment gourmand d'entrées fraîches pour accompagner votre repas." },
      ar: { name: "صحن مقبلات مشكل (صغير)", desc: "تشكيلة شهية من المقبلات الطازجة بجانب طبقك الرئيسي." }
    },
    {
      id: "moutabbalat-assiette",
      category: "entrees",
      price: 350,
      fr: { name: "Moutabbalat (Assiette)", desc: "Crème onctueuse préparée chaque matin, filet d'huile d'olive et épices douces." },
      ar: { name: "صحن متبلات", desc: "متبلات كريمية طازجة محضرة يومياً مع زيت الزيتون والتوابل الأصيلة." }
    },
    {
      id: "kebbeh-piece",
      category: "entrees",
      price: 200,
      fr: { name: "Kebbeh (Pièce)", desc: "Pièce de kebbeh dorée et croustillante à l'extérieur, garniture savoureuse à l'intérieur." },
      ar: { name: "كبة (بالحبة)", desc: "حبة كبة مقلية ومقرمشة من الخارج بحشوة أصيلة غنية من الداخل." }
    },
    {
      id: "falafel-piece",
      category: "entrees",
      price: 30,
      fr: { name: "Falafel (Pièce)", desc: "Boulette de falafel croustillante et parfumée aux herbes, servie bien chaude." },
      ar: { name: "فلافل (بالحبة)", desc: "حبة فلافل ساخنة ومقرمشة بنكهة الأعشاب الطازجة." }
    }
  ]
};
