# قدراتي بلس

أريد إنشاء موقع محاكي اختبارات القدرات العامة حسب ملف المواصفات المرفق ("مشروع إنشاء موقع محاكي اختبارات القدرات العامة") بالكامل، والكتاب المرفق ("كتاب التأسيس" PDF) هو مصدر المحتوى.

قرارات المستخدم (ملزمة):
- النطاق الحالي: الباب الأول فقط من الكتاب ودروسه السبعة وقواعده ("انت خذ فقط اول باب فقط الي فيه سبع دروس نبي حاليا اول باب ودروسه وقواعده"). الدروس: العمليات على الأعداد، قابلية القسمة، الكسور، الأعداد العشرية، الأسس، العمليات على الجذور، الفرق بين مربعين (الصفحات تقريباً ٥ إلى ٥٣). يبقى بالإمكان إضافة باقي الأبواب لاحقاً من صفحة إدارة الكتاب.
- ترقيم القواعد: ترقيم متسلسل للكتاب كله (من ١ إلى آخر قاعدة)، وليس حسب الدرس. ملاحظة: الكتاب نفسه يرقّم القواعد داخل كل درس (قاعدة ٤، قاعدة ٥...)، فالموقع يعيد ترقيمها تسلسلياً حسب ترتيب ظهورها في الكتاب.
- بدون تسجيل دخول: موقع شخصي لمستخدم واحد.
- بدون مؤقت في الاختبارات.
- عدد الأسئلة الافتراضي لكل اختبار: ٢٠ سؤالاً، قابل للتغيير من إعدادات كل اختبار.
- الكتاب كمي فقط (تأسيس الكمي - منصة أينشتاين، ١٤٧ صفحة).

ملاحظة تقنية: استخراج النص العربي من هذا الـPDF مباشرة (pdftotext) يُخرج نصاً مشوّهاً بسبب الخطوط، لذا يُفضّل قراءة الصفحات كصور بنموذج ذكاء اصطناعي يدعم الرؤية، مع شاشة مراجعة واعتماد للقواعد قبل استخدامها في الاختبارات.

ابنِ موقعاً حقيقياً يعمل بكامل وظائفه وليس نموذجاً تجريبياً. المستخدم طلب ألا يُسأل أي سؤال أثناء البناء: اتخذ القرارات المفتوحة بنفسك وأكمل البناء.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4fee6843-64ed-4089-8796-4fa5dfc7012e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
