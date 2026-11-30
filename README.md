# Y-Apex

مشروع جدار ناري ومراقب اتصالات لويندوز. الواجهة الجديدة حالياً معاينة فقط ولا تعرض الاتصالات الحقيقية أو تطبق قواعد.

## حالة المستودع
أُعيد مصدر نسخة Windows التجريبية السابقة، وأُضيف مضيف لواجهة HTML داخل WPF. الواجهة الجديدة للمعاينة فقط وغير مربوطة بالخدمة أو الحسابات. ليس هذا إصداراً جاهزاً للنشر؛ راجع [حالة الدمج](docs/web-ui-integration.md) و[متطلبات اللوحة الأم](docs/mother-panel-readiness.md).

## الموجود الآن
- كود Windows المستعاد من الإصدار السابق، وواجهة HTML للمعاينة فقط.
- خطة المشروع وقواعد العمل: docs/plan.md و docs/rules.md
- قائمة المهام وطرق اختبارها: TASKS.md
- الرخصة والإشعارات: LICENSE و NOTICE.md
- إعدادات CI وفحص الأسرار وتحديث الحزم: .github/
- موقع التوثيق العام: site/

## الهيكل
```
.editorconfig
.gitattributes
.github/
  ISSUE_TEMPLATE/
    bug_report.md
  PULL_REQUEST_TEMPLATE.md
  dependabot.yml
  workflows/
    ci.yml
    pages.yml
.gitignore
CHANGELOG.md
CONTRIBUTING.md
Directory.Build.props
LICENSE
NOTICE.md
PRIVACY.md
README.en.md
README.md
SECURITY.md
TASKS.md
THIRD-PARTY-NOTICES.md
assets/
  icons/
catalog.entry.json
config/
  shared-links.json
docs/
  architecture.md
  dev-setup.md
  glossary.md
  icons.md
  localization.md
  plan.md
  release.md
  rules.md
  spec.md
  structure.md
  testing.md
  threat-model.md
installer/
locales/
  ar.json
  en.json
site/
  .nojekyll
  app.js
  i18n/
    ar.json
    en.json
  index.html
  style.css
src/
tests/
tools/
```

## البناء
حل Windows يتطلب .NET 10 وWebView2 Runtime. راجع [البناء المحلي](docs/build-local.md) و[حالة دمج الواجهة](docs/web-ui-integration.md) قبل أي تجربة، واستخدم جهازاً وهمياً.

## الخصوصية والأمان
يعمل بلا إنترنت افتراضياً ولا يرسل بيانات. التفاصيل في PRIVACY.md و SECURITY.md.

## الرخصة
MIT مبدئياً، وتُراجع قبل أول إصدار علني. انظر LICENSE.

## التواصل
170477919+yswef@users.noreply.github.com