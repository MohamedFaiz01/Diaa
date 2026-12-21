# ضياء الثريا — بخور ومنتجات سودانية

موقع ثابت (Static) عربي RTL، بدون أي خطوة بناء. الهوية البصرية: **بنفسجي غامق + ذهبي** (لون الشعار).

## الملفات

```
diyaa-althurayya/
├── index.html                    # الصفحة الرئيسية
├── _headers                      # رؤوس الأمان (CSP, HSTS, ...)
├── robots.txt
├── .well-known/security.txt
└── assets/
    ├── css/styles.css
    ├── js/main.js
    └── img/
        ├── logo.png              # ← ضع شعارك هنا (مطلوب)
        └── logo.svg              # شعار بديل يُستخدم تلقائياً إن غاب logo.png
```

## ⚠️ خطوة واحدة مطلوبة: الشعار

احفظ صورة الشعار التي أرسلتها باسم **`assets/img/logo.png`** (PNG بخلفية شفافة، مقاس 512×512 أو أكبر).
إن لم توجد الصورة، يعرض الموقع الشعار البديل `logo.svg` تلقائياً بدل أيقونة مكسورة.

## التشغيل محلياً

```bash
cd diyaa-althurayya
python3 -m http.server 8080
# افتح http://localhost:8080
```

## النشر على Cloudflare (Workers — Static Assets)

1. [Create application](https://dash.cloudflare.com/37b89c3bc0c6984a18db20da29a17e58/workers-and-pages/create) → **Upload your static files**.
2. اسحب **محتوى** المجلد كما هو (يجب أن يكون `index.html` و`_headers` في الجذر، ومعهما `assets/`).
3. بعد النشر: `https://<worker-name>.<subdomain>.workers.dev`.
4. دومين مخصص: **Domains & Routes → Add custom domain**.

> `_headers` لا يعمل عند الفتح المباشر من القرص (file://) — يعمل فقط بعد النشر على Cloudflare.

---

## الأمان — ما تم تطبيقه فعلياً

| الإجراء | التفصيل |
| --- | --- |
| **Content-Security-Policy صارم** | `default-src 'self'` — لا سكربتات أو تنسيقات خارجية إطلاقاً، ما يمنع XSS وحقن أكواد طرف ثالث. |
| **لا يوجد كود مضمّن (inline)** | كل JS/CSS في ملفات منفصلة، ولا يوجد `onclick` أو `style=""` — لذلك لا حاجة لـ `unsafe-inline`. |
| **HSTS** | `max-age=31536000; includeSubDomains; preload` — يفرض HTTPS. |
| **منع التضمين** | `frame-ancestors 'none'` + `X-Frame-Options: DENY` (حماية من Clickjacking). |
| **nosniff** | يمنع تخمين أنواع الملفات (MIME sniffing). |
| **Referrer-Policy** | لا تسريب مسارات داخلية للمواقع الخارجية. |
| **Permissions-Policy** | تعطيل الكاميرا/الميكروفون/الموقع/الدفع. |
| **COOP / CORP** | عزل النطاق ضد هجمات القنوات الجانبية. |
| **بدون خادم أو قاعدة بيانات** | لا يوجد نموذج يُرسل بيانات لسيرفر → لا SQL Injection، لا تخزين بيانات عملاء، لا مفاتيح API في الكود. |
| **نموذج التواصل عبر واتساب** | الرسالة تُبنى في المتصفح وتُفتح في واتساب فقط. |
| **تنقية المدخلات** | تحقق من رقم الجوال + `maxlength` على كل الحقول + إدراج النصوص عبر `textContent` لا `innerHTML`. |
| **روابط خارجية آمنة** | كل رابط خارجي `rel="noopener noreferrer"`. |
| **بدون خطوط أو مكتبات خارجية** | لا Google Fonts ولا CDN — صفر طلبات لجهات خارجية. |

### إعدادات إضافية على حساب Cloudflare (موصى بها بشدة)

هذه لا تُضبط من الملفات، بل من لوحة التحكم:

1. **SSL/TLS → Overview**: الوضع **Full (strict)**.
2. **SSL/TLS → Edge Certificates**: فعّل **Always Use HTTPS** و**Automatic HTTPS Rewrites** و**HSTS**.
3. **Security → Settings**: فعّل **Bot Fight Mode** و**Browser Integrity Check**.
4. **Security → WAF → Rate limiting rules**: قاعدة على `/` — مثلاً ٦٠ طلباً/دقيقة لكل IP.
5. **Security → WAF → Custom rules**: حجب الطلبات التي تحمل User-Agent فارغاً أو مسيئاً.
6. **Scoped API Tokens**: لا تستخدم الـ Global API Key، وأنشئ توكن بصلاحية `Workers Scripts:Edit` فقط.
7. **2FA** على حساب Cloudflare وعلى حسابي إنستغرام/سناب/واتساب بزنس.
8. **Under Attack Mode** متاح مؤقتاً من **Security → Settings** عند أي هجوم.

> **بصراحة تامة:** لا يوجد موقع «غير قابل للاختراق» — لكن هذا الموقع **ساكن بالكامل** (ملفات HTML/CSS/JS فقط، بلا خادم ولا قاعدة بيانات ولا تسجيل دخول)، وهو أصعب أنواع المواقع في الاستهداف: لا يوجد ما يُخترق أصلاً سوى حساب Cloudflare نفسه. لذلك أهم خطوة أمنية هي **حماية حساب Cloudflare بـ 2FA وتوكن محدود الصلاحية**.

---

## التخصيص

| ما تريد تغييره | المكان |
| --- | --- |
| الألوان | متغيرات `:root` في `assets/css/styles.css` |
| المنتجات والأسعار | مصفوفة `PRODUCTS` في `assets/js/main.js` |
| الأقسام | مصفوفة `CATEGORIES` في `assets/js/main.js` |
| رقم الواتساب | `WHATSAPP_NUMBER` في `main.js` + الروابط في `index.html` |
| كود الخصم | قسم `#offers` في `index.html` |
| ساعات العمل / العنوان | `index.html` (الشريط العلوي وقسم التواصل) |

### روابط التواصل المستخدمة

- واتساب: `0559709460` → `https://wa.me/966559709460`
- رابط رسالة واتساب: `https://wa.me/message/5WQ3BRADG733H1`
- إنستغرام: `https://www.instagram.com/diaa_althuraya`
- سناب شات: `https://www.snapchat.com/add/diyaaalthuraya`
