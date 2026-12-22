# BIG BOSS food — Site Web Officiel (Cité Draria, Alger)

الموقع الرسمي المزدوج اللغة (**الفرنسية + العربية**) لمطعم **BIG BOSS food** في حي درارية، الجزائر العاصمة — مصمم بهوية الأسود والذهبي والأحمر وبجودة UX/UI عالية لجميع مقاسات الهواتف (`320px` حتى `1440px+`) وجاهز للنشر المباشر على **Cloudflare Pages**.

## المميزات الأساسية (الإصدار v2)
- **تصميم Mobile-First متكامل:** شريط سفلي ثابت على الهواتف (**اتصال / المسار / اطلب الآن**)، سلة طلب تظهر كـ Bottom Sheet على الهاتف وDrawer جانبي على الحاسوب، وصورة Hero عمودية مخصصة للهواتف (`hero-mobile.webp`).
- **منيو تفاعلي مقسم بأقسام لاصقة (Sticky Tabs + Scrollspy):** بحث فوري يتجاهل التشكيل وعلامات النطق (`FR` و`AR`)، تحديث فوري للكمية والإجمالي مع تنبيه Toast، و35 طبقاً معتمداً بالأسعار (`DA`).
- **مفتاح ذكي لتفعيل واتساب (`whatsappReady`):** طالما رقم واتساب غير مفعّل، يستخدم الموقع تلقائياً **الاتصال المباشر + Facebook Messenger** مع نسخ ملخص الطلب تلقائياً للحافظة. بمجرد جاهزية واتساب، عدّل سطراً واحداً فقط في `config.js`.
- **حالة الفتح الحية بتوقيت الجزائر (`Africa/Algiers`):** يعرض `مفتوح الآن`، `يغلق قريباً` (الساعة `03:00`)، أو `مغلق` (`11:00 – 04:00` يومياً).
- **روابط خرائط جوجل والتقييمات والحسابات الرسمية:**
  - Google Maps: `https://maps.app.goo.gl/pitJMNWRQcFo56B3A`
  - تقييم Google المباشر (`5.0 ★`): `https://g.page/r/CbNHWRfu_0GXEBM/review`
  - Instagram / TikTok / Facebook: `@bigbossfood.draria`
- **Local SEO وPWA:** بيانات منظمة `Restaurant` JSON-LD (مع `hasMap`, `hasMenu`, `acceptsReservations`), `manifest.webmanifest`, وأيقونات الهواتف (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`).

## تفعيل واتساب لاحقاً (خطوة واحدة فقط)
افتح ملف **`config.js`** وغيّر السطر التالي من `false` إلى `true`:
```js
whatsappReady: true,
whatsappNumber: "213564437667", // غيّره إذا استعملت رقماً آخر
```
وسيتحوّل الموقع بالكامل (الأزرار، السلة، النصوص، وزر واتساب العائم على الحاسوب) للطلب المباشر عبر واتساب.

## خطوات النشر على Cloudflare Pages في دقيقتين
1. افتح **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. اختر المستودع **`alikaci/big-boss-food`**.
3. إعدادات البناء (Build settings):
   - **Framework preset:** `None`
   - **Build command:** *(اتركه فارغاً)*
   - **Build output directory:** `/` *(أو اتركه فارغاً)*
4. اضغط **Save and Deploy**.
5. لربط الدومين النهائي (مثل `bigbossfooddz.com`): ادخل إلى تبويب **Custom domains** → **Set up a custom domain** → أدخل الدومين وأكد الربط التلقائي للـ DNS والـ SSL.

## تعديل الدومين أو الأسعار
جميع البيانات والأسعار والروابط في ملف **`config.js`**. عند تغيير الدومين عن `bigbossfooddz.com`، عدّله في `config.js` وفي `canonical` و`og:*` و`JSON-LD` داخل `index.html` وفي `sitemap.xml` و`robots.txt`.
