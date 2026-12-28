/* ==========================================================
   الأقسام والأصناف
   - كل قسم (رجالي، نسائي...) يحتوي على أصناف.
   - كل صنف مجموعة صور فقط، ولا يظهر له اسم على الموقع.
   - السعر: إن تُرك فارغاً يظهر "السعر عند التواصل" وعند الضغط عليه يفتح واتساب.
   - الصور داخل مجلد images بالصيغة: <البادئة>-<رقم الصورة>.jpg
   ========================================================== */

window.WA_PHONE = '963957449482';
window.IG_URL = 'https://www.instagram.com/darbshoes.sy';
window.SITE_BASE = 'https://darbshoes.pages.dev/';

function makeItem(base, count, price) {
  const photos = [];
  for (let p = 1; p <= count; p++) photos.push('images/' + base + '-' + p + '.jpg');
  return { photos: photos, price: price || '' };
}

function placeholderItems(prefix, itemCount, photoCount) {
  const list = [];
  for (let i = 1; i <= itemCount; i++) list.push(makeItem(prefix + '-' + i, photoCount));
  return list;
}

window.CATALOG = {
  wholesale: [
    {
      name: 'رجالي', desc: 'للاستخدام اليومي والمناسبات الرسمية', color: '#2a2622',
      items: [
        makeItem('wh-men-lacoste', 5),
        makeItem('wh-men-zara', 6),
        makeItem('wh-men-polo', 5),
        makeItem('wh-men-single', 1)
      ]
    },
    {
      name: 'نسائي', desc: 'أناقة تناسب كل المناسبات', color: '#3a322a',
      items: [
        makeItem('wh-women-f1', 5),
        makeItem('wh-women-f2', 4),
        makeItem('wh-women-f3', 4),
        makeItem('wh-women-f4', 4),
        makeItem('wh-women-f5', 4),
        makeItem('wh-women-f7', 2),
        makeItem('wh-women-f8', 4),
        makeItem('wh-women-f9', 2),
        makeItem('wh-women-f10', 7),
        makeItem('wh-women-f11', 5),
        makeItem('wh-women-f12', 5),
        makeItem('wh-women-f13', 3),
        makeItem('wh-women-f14', 4),
        makeItem('wh-women-f15', 5),
        makeItem('wh-women-f16', 4),
        makeItem('wh-women-f17', 4),
        makeItem('wh-women-f19', 4),
        makeItem('wh-women-f20', 5),
        makeItem('wh-women-f21', 6),
        makeItem('wh-women-f23', 6)
      ]
    },
    {
      name: 'بناتي + ب ب', desc: 'موديلات بناتي وبيبي بالجملة، الشحن لكافة المحافظات', color: '#8a5a6b',
      items: [
        makeItem('wh-girls-f6', 5)
      ]
    }
  ],
  retail: [
    {
      name: 'رجالي', desc: 'أنواع محددة للبيع المفرد', color: '#2a2622',
      items: [1, 2, 3, 4, 5, 6].map(n => makeItem('rt-men-' + n, 1))
    },
{
      name: 'نسائي', desc: 'موديلات مفرق نسائية، الشحن لكافة المحافظات', color: '#3a322a',
      items: [
        makeItem('rt-women-100', 4),
        makeItem('rt-women-101', 3),
        makeItem('rt-women-102', 2),
        makeItem('rt-women-103', 2),
        makeItem('rt-women-104', 2),
        makeItem('rt-women-105', 1),
        makeItem('rt-women-106', 2),
        makeItem('rt-women-107', 3),
        makeItem('rt-women-108', 3),
        makeItem('rt-women-110', 6),
        makeItem('rt-women-111', 2),
        makeItem('rt-women-112', 3),
        makeItem('rt-women-113', 2),
        makeItem('rt-women-114', 3),
        makeItem('rt-women-119', 2)
      ]
    },
    {
      name: 'حقائب', desc: 'حقائب مفرق، الشحن لكافة المحافظات', color: '#b8924a',
      items: [makeItem('rt-bags-120', 10)]
    }
  ]
};

/* مساعدات مشتركة */
window.makeImg = function (src, alt, text) {
  const img = document.createElement('img');
  img.src = src; img.alt = alt; img.loading = 'lazy';
  img.onerror = () => {
    const ph = document.createElement('span');
    ph.className = 'ph';
    ph.textContent = text;
    img.replaceWith(ph);
  };
  return img;
};

window.priceMsg = function (photoPath) {
  return 'ما هو سعر هذا الموديل:\n' + window.SITE_BASE + photoPath;
};

window.waLink = function (msg) {
  return 'https://wa.me/' + window.WA_PHONE + (msg ? '?text=' + encodeURIComponent(msg) : '');
};
