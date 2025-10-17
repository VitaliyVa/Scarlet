# Мультимовність (i18n) - Повний гайд

## 📋 Зміст
1. [Швидкий старт](#швидкий-старт)
2. [Структура проекту](#структура-проекту)
3. [Як додавати переклади](#як-додавати-переклади)
4. [Правила перекладів](#правила-перекладів)
5. [Використання в компонентах](#використання-в-компонентах)
6. [SEO та метадані](#seo-та-метадані)
7. [Як додати нову мову](#як-додати-нову-мову)
8. [Як відмовитись від мультимовності](#як-відмовитись-від-мультимовності)
9. [Troubleshooting](#troubleshooting)

---

## Швидкий старт

### Налаштовані мови
- 🇬🇧 Англійська (en) - за замовчуванням
- 🇺🇦 Українська (uk)

### Як працює
1. Користувач заходить на сайт → автоматично редіректить на `/en` або `/uk`
2. Мова визначається з:
   - Cookie `i18next` (якщо користувач вже обирав)
   - `Accept-Language` header браузера
   - За замовчуванням - англійська

### URLs
```
/           → redirect → /en
/en         → англійська версія
/uk         → українська версія
/en#about   → англійська з anchor
/uk#about   → українська з anchor
```

---

## Структура проекту

```
src/
├── locales/              # Переклади (1 файл = 1 мова)
│   ├── en/
│   │   ├── common.json        # Загальні тексти
│   │   ├── home.json          # Головна сторінка
│   │   ├── navigation.json    # Навігація
│   │   ├── header.json        # Header
│   │   ├── footer.json        # Footer
│   │   ├── ui.json            # UI елементи
│   │   ├── validation.json    # Валідація форм
│   │   └── metadata.json      # SEO метадані
│   └── uk/
│       └── ... (аналогічно)
│
├── app/
│   ├── [locale]/         # Динамічний роутинг
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── sitemap.ts        # Мультимовний sitemap
│   └── robots.ts
│
├── shared/
│   ├── config/
│   │   └── i18n.ts       # Конфігурація мов
│   └── lib/
│       └── i18n/
│           ├── server.ts    # Для серверних компонентів
│           ├── client.ts    # Для клієнтських компонентів
│           ├── get-locale.ts
│           ├── metadata.ts
│           └── index.ts
│
├── features/
│   └── LanguageSwitcher/ # Перемикач мов
│
└── middleware.ts         # Автоматичне визначення мови
```

---

## Як додавати переклади

### 1. Створіть або відредагуйте JSON файл

**Англійська версія** (`src/locales/en/mypage.json`):
```json
{
  "hero": {
    "title": "Contact Us",
    "subtitle": "Get in Touch",
    "button": "Send"
  }
}
```

**Українська версія** (`src/locales/uk/mypage.json`):
```json
{
  "hero": {
    "title": "Контакти",
    "subtitle": "Зв'яжіться",
    "button": "Надіслати"
  }
}
```

### 2. Використайте у компоненті

```tsx
// Серверний компонент
const { t } = await useTranslation(locale, 'mypage')

<h1>{t('hero.title')}</h1>
<p>{t('hero.subtitle')}</p>
<button>{t('hero.button')}</button>
```

---

## ⚠️ Правила перекладів

### Найважливіше правило: Довжина тексту

**Переклади мають бути приблизно однакової довжини з оригіналом!**

#### ✅ Правильно:

| Англійська | Українська | Коментар |
|------------|------------|----------|
| Contact Us | Контакти | Коротко і в тему |
| Services | Послуги | Однакова довжина |
| About | Про нас | ~2x довше, але ОК для короткого слова |
| Team | Команда | Однакова довжина |
| FAQ | Питання | Однакова довжина |

#### ❌ Неправильно:

| Англійська | ❌ Погана українська | ✅ Краща українська |
|------------|---------------------|-------------------|
| Contact Us | Зв'яжіться з нами будь ласка | Контакти |
| Services | Надання послуг та сервісів | Послуги |
| About | Докладна інформація про нас | Про нас |
| Home | Головна сторінка веб-сайту | Головна |

### Чому це важливо?

1. **Дизайн ламається** - довгий текст не вміщується в кнопки/меню
2. **Мобільна версія** - ще менше місця
3. **UI виглядає непрофесійно** - текст виходить за межі
4. **Різна висота елементів** - порушується вертикальний ритм

### Загальні поради:

#### 1. Навігація та кнопки
- Використовуйте **короткі** варіанти
- Максимум 1-2 слова
- Уникайте займенників ("наш", "наша")

```json
// ✅ Добре
{
  "navigation": {
    "home": "Головна",
    "services": "Послуги",
    "contact": "Контакти"
  }
}

// ❌ Погано
{
  "navigation": {
    "home": "Головна сторінка",
    "services": "Наші послуги",
    "contact": "Зв'язатися з нами"
  }
}
```

#### 2. Заголовки
- Можуть бути трохи довші
- Але не перевищуйте 150% від оригіналу
- Перевіряйте на мобільних

```json
// ✅ Добре
{
  "hero": {
    "title": "Welcome to Your Company",
    "title_uk": "Ласкаво просимо до Вашої Компанії"
  }
}
```

#### 3. Описи та параграфи
- Можуть бути різної довжини
- Головне щоб не ламали layout
- Перевіряйте wrap на маленьких екранах

#### 4. Aria-labels
- Можуть бути довші (не видимі для користувача)
- Але краще теж стисло

```json
{
  "ariaLabels": {
    "callUs": "Зателефонувати", // ✅ Коротко
    "openCalendar": "Відкрити календар" // ✅ ОК, не критично
  }
}
```

### Як перевірити довжину?

1. **Візуально** - відкрийте обидві версії і порівняйте
2. **Символи** - 
   - Навігація: ±2 символи від оригіналу
   - Кнопки: ±3 символи
   - Заголовки: ±20 символів
3. **Мобільна** - обов'язково перевірте на телефоні

### Інструменти для коротких перекладів:

- **Синоніми**: "Get in touch" → "Контакти" (не "Зв'яжіться з нами")
- **Скорочення**: "About Us" → "Про нас" (не "Детально про нашу компанію")
- **Іменники замість дієслів**: "Contact" → "Контакти" (не "Зв'язатися")
- **Видаляйте зайві слова**: "Our Services" → "Послуги" (без "Наші")

---

## Використання в компонентах

### У серверних компонентах

```tsx
import { useTranslation } from '@/shared/lib/i18n/server'
import { type Locale } from '@/shared/config/i18n'

interface PageProps {
  locale: Locale
}

export async function MyPage({ locale }: PageProps) {
  const { t } = await useTranslation(locale, 'namespace')
  
  return <h1>{t('key')}</h1>
}
```

### У клієнтських компонентах

```tsx
'use client'

import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'

export function MyComponent({ locale }: { locale: Locale }) {
  const { t } = useTranslation(locale, 'namespace')
  
  return <button>{t('submit')}</button>
}
```

### Важливо для гідрації!

Завжди передавайте `locale` як **prop з серверного компонента**:

```tsx
// ✅ Правильно
// layout.tsx (серверний)
<Header locale={locale} />

// Header (клієнтський)
export function Header({ locale }: { locale: Locale }) {
  const { t } = useTranslation(locale, 'header')
}

// ❌ Неправильно - викличе помилку гідрації
// Header (клієнтський)
export function Header() {
  const locale = useCurrentLocale() // ❌ Проблема!
}
```

### suppressHydrationWarning

Для перекладеного тексту оберніть у `<span>`:

```tsx
<Link href={url}>
  <span suppressHydrationWarning>{t('navigation.home')}</span>
</Link>
```

---

## SEO та метадані

### Мультимовні метадані

У файлі сторінки:

```tsx
import { generateI18nMetadata } from '@/shared/lib/i18n/metadata'

export async function generateMetadata({ params }: PageProps) {
  const locale = getValidLocale((await params).locale)
  
  return await generateI18nMetadata({
    locale,
    page: 'home', // ключ з metadata.json
  })
}
```

### Додайте переклади метаданих

**`src/locales/en/metadata.json`**:
```json
{
  "pages": {
    "home": {
      "title": "Home",
      "description": "Welcome to our website"
    }
  }
}
```

**`src/locales/uk/metadata.json`**:
```json
{
  "pages": {
    "home": {
      "title": "Головна",
      "description": "Ласкаво просимо на наш сайт"
    }
  }
}
```

### Що генерується автоматично:

✅ `<title>` - локалізований  
✅ `<meta name="description">` - локалізований  
✅ `<meta property="og:*">` - OpenGraph для Facebook/LinkedIn  
✅ `<meta name="twitter:*">` - Twitter Cards  
✅ `<link rel="alternate" hreflang>` - для всіх мов  
✅ `<link rel="canonical">` - поточна мова  

---

## Як додати нову мову

### 1. Оновіть конфігурацію

**`src/shared/config/i18n.ts`**:
```ts
export const i18nConfig = {
  defaultLocale: 'en',
  locales: ['en', 'uk', 'de'], // ← додали німецьку
  localeLabels: {
    en: 'EN',
    uk: 'UA',
    de: 'DE', // ← додали
  },
}
```

### 2. Створіть папку з перекладами

```
src/locales/de/
├── common.json
├── home.json
├── navigation.json
├── header.json
├── footer.json
├── ui.json
├── validation.json
└── metadata.json
```

### 3. Заповніть переклади

Скопіюйте з `en/` та перекладіть, **дотримуючись правил довжини**!

### 4. Готово! 🎉

Нова мова автоматично з'явиться в LanguageSwitcher, sitemap, metadata.

---

## Як відмовитись від мультимовності

### 1. Видаліть файли
```bash
rm -rf src/locales/
rm -rf src/shared/lib/i18n/
rm src/middleware.ts
rm -rf src/features/LanguageSwitcher/
```

### 2. Переструктуруйте роутинг
```bash
mv src/app/[locale]/layout.tsx src/app/layout.tsx
mv src/app/[locale]/page.tsx src/app/page.tsx
rm -rf src/app/[locale]/
```

### 3. Видаліть залежності
```bash
npm uninstall i18next react-i18next i18next-resources-to-backend accept-language
```

### 4. Замініть `t()` на жорсткі рядки

У компонентах замість:
```tsx
{t('navigation.home')}
```

Пишіть:
```tsx
Home
```

---

## Troubleshooting

### Помилка гідрації

**Проблема**: `Hydration failed`

**Рішення**:
- Передавайте `locale` як prop з серверного layout
- Використовуйте `<span suppressHydrationWarning>` для тексту

### Переклади не завантажуються

**Проблема**: Відображаються ключі

**Рішення**:
- Перевірте наявність файлів у `src/locales/{locale}/`
- Перезапустіть: `npm run dev`
- Очистіть: `rm -rf .next`

### Middleware редіректить sitemap/robots

**Проблема**: `/sitemap.xml` → `/en/sitemap.xml`

**Рішення**: Вже виправлено в `middleware.ts` matcher

### Текст не вміщується в кнопку

**Проблема**: "Зв'яжіться з нами" замість "Contact"

**Рішення**: **Дотримуйтесь правил довжини тексту** (див. вище)

### Різна висота елементів на різних мовах

**Проблема**: На англійській 1 рядок, на українській 2

**Рішення**: Скоротіть український переклад або додайте `min-height` в CSS

---

## Корисні посилання

- [react-i18next документація](https://react.i18next.com/)
- [Next.js i18n](https://nextjs.org/docs/app/building-your-application/routing/internationalization)
- [Google Hreflang Guide](https://developers.google.com/search/docs/specialty/international/localized-versions)

---

## Чеклист перед деплоєм

- [ ] Всі переклади додані для всіх мов
- [ ] Перевірено довжину текстів (навігація, кнопки)
- [ ] Протестовано на мобільних (обидві мови)
- [ ] Встановлено `NEXT_PUBLIC_SITE` у `.env`
- [ ] Перевірено `/sitemap.xml` та `/robots.txt`
- [ ] Перевірено метадані через DevTools
- [ ] Без помилок гідрації в консолі
- [ ] LanguageSwitcher працює
- [ ] Cookie зберігає вибір мови

---

**Готово! Мультимовність налаштована професійно! 🌍✨**

