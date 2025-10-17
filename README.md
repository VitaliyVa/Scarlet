# Next.js Template


## 🚀 Технології

- **Framework**: [Next.js 15](https://nextjs.org/) з App Router
- **Мова**: [TypeScript](https://www.typescriptlang.org/)
- **Стилізація**: [Tailwind CSS](https://tailwindcss.com/)
- **Лінтинг**: [Biome](https://biomejs.dev/) замість ESLint (швидший у 20-50 разів)
- **Стейт-менеджмент**: [Zustand](https://zustand-demo.pmnd.rs/)
- **UI Компоненти**: [Radix UI](https://www.radix-ui.com/)
- **Архітектура**: [Feature-Sliced Design (FSD)](https://feature-sliced.design/)
- **Документація компонентів**: [Storybook](https://storybook.js.org/)
- **Іконки**: [Lucide React](https://lucide.dev/)

## 📁 Структура проекту (FSD)

```
src/
├── app/                    # Next.js App Router (layout, page, loading, error)
├── pagesComponent/         # Компоненти сторінок (FSD layer, не роутинг!)
├── widgets/                # Складні композиційні компоненти
├── features/               # Функціональні/логічні компоненти (CounterDemo, ThemeToggle)
├── entities/               # Бізнес-сутності
├── shared/                 # Спільні утиліти та компоненти
│   ├── ui/
│   │   ├── base/           # Базові dumb-компоненти (Button, Input, Semantic)
│   │   └── stories/        # Storybook stories для UI
│   ├── lib/                # Утиліти
│   ├── config/             # Конфігурації
│   └── assets/             # Статичні ресурси
└── store/                  # Zustand stores
```

- Всі UI-компоненти без логіки — у `src/shared/ui/base/`
- Всі story-файли для UI — у `src/shared/ui/stories/`
- Всі компоненти з логікою (стан, інтеракції, підключення store) — у `src/features/`

### Опис шарів FSD:

- **app** - роутинг, layout, entry points (тільки page.tsx, layout.tsx, loading.tsx, error.tsx)
- **pagesComponent** - "розумні" компоненти сторінок (структура, бізнес-логіка, але не роутинг)
- **widgets** - самодостатні блоки (header, footer, sidebar)
- **features** - функціональності користувача (логін, пошук, коментарі)
- **entities** - бізнес-сутності (user, product, order)
- **shared** - переісталісовувані ресурси

#### Приклад:

- `/thank-you` → `app/thank-you/page.tsx` (роут)
- `app/thank-you/page.tsx` імпортує компонент з `pagesComponent/thank-you/thank-you-page.tsx`

## 📄 Єдине джерело сторінок

- Всі сторінки (навігація, sitemap, футер тощо) мають єдине джерело: об'єкт `PAGES` у `src/shared/config/site.ts`
- Додавай/редагуй сторінки тільки там, використовуй цей об'єкт у всіх місцях
- Для отримання всіх сторінок для навігації/сайтмапу використовуй `getVisiblePages()`
- Для отримання конкретної сторінки — `getPage('HOME')`

**Приклад:**
```ts
import { PAGES, getVisiblePages, getPage } from '@/shared/config/site'
const navPages = getVisiblePages()
const homePage = getPage('HOME')
```

## 📁 Іменування компонентів
- Папки для tsx-компонентів створюй з Великої літери (наприклад, /Header/)
- Головний файл компонента — index.tsx (з маленької)

## 🛠 Команди

```bash
# Розробка
npm run dev

# Збірка для продакшену
npm run build

# Запуск продакшен версії
npm run start

# Лінтинг та форматування (Biome)
npm run lint          # Перевірка та автовиправлення
npm run format        # Форматування коду
npm run check         # Тільки перевірка без змін

# Перевірка типів
npm run type-check

# Storybook
npm run storybook           # Запуск Storybook
npm run build-storybook     # Збірка Storybook
```

## ⚙️ Налаштування

### Biome

Biome налаштований для заміни ESLint та Prettier. Конфігурація в `biome.json`:

- Автоматичне форматування
- Лінтинг з a11y правилами
- Організація імпортів
- Підтримка JSX

### Tailwind CSS

Налаштована кольорова схема з CSS змінними для легкої зміни тем:

```css
/* Light theme */
:root {
  --primary: 221.2 83.2% 53.3%;
  --background: 0 0% 100%;
  /* ... */
}

/* Dark theme */
.dark {
  --primary: 217.2 91.2% 59.8%;
  --background: 222.2 84% 4.9%;
  /* ... */
}
```

### Zustand Store

- Всі stores в `src/store/`
- Використовуй devtools middleware для дебагу
- Типізуй всі stores з TypeScript
- Actions з namespace: 'storeName/actionName'
- Окремі селектори для кожного поля (щоб уникнути ре-рендерів)
- **Селектори для кожного slice лежать окремо в `src/store/selectors/`**
- **`useStore` тільки в `index.ts`, жодних циклічних залежностей**

**Приклад структури:**
```
src/store/
  index.ts           # тільки useStore
  selectors/
    counter.ts       # useCount, useIncrement, useCounter...
    text.ts          # useText, useSetText, useTextStore...
    index.ts         # barrel-експорт
  slices/
    counter-slice.ts
    text-slice.ts
```

**Як додати новий slice:**
1. Додаєш slice у `slices/`
2. Додаєш селектори у `selectors/`
3. Додаєш у StoreState в `index.ts`

**Використання:**
```ts
import { useCounter } from '@/store/selectors'
import { useTextStore } from '@/store/selectors'
```

### Redux DevTools

Zustand інтегрований з Redux DevTools для дебагу в development режимі:

1. Встанови [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools)
2. Відкрий DevTools → Redux tab
3. Всі зміни store будуть відображатися з назвами actions (counter/increment, counter/decrement тощо)

## 🧩 UI Компоненти

### Button

```tsx
import { Button } from '@/shared/ui'

// Варіанти
<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// Розміри
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">🚀</Button>
```

### Input

```tsx
import { Input } from '@/shared/ui'

<Input type="text" placeholder="Введіть текст..." />
<Input type="email" placeholder="email@example.com" />
<Input type="password" placeholder="Пароль" />
```

## 📖 Storybook

Компоненти документуються в Storybook. Для запуску:

```bash
npm run storybook
```

Storybook буде доступний за адресою `http://localhost:6006`

## 🎨 Кольорова схема

Проект використовує систему дизайну з CSS змінними:

- `primary` - основний колір
- `secondary` - вторинний колір
- `background` - фон
- `foreground` - текст
- `muted` - приглушені елементи
- `accent` - акценти
- `destructive` - помилки

## 📱 Адаптивність

Всі компоненти розроблені з mobile-first підходом:

- `sm:` - 640px і більше
- `md:` - 768px і більше
- `lg:` - 1024px і більше
- `xl:` - 1280px і більше

## 🔧 Додаткові налаштування

### TypeScript

- Строга типізація
- Path mapping (`@/*` -> `./src/*`)
- Підтримка JSX

### Next.js

- App Router
- Оптимізація пакетів
- Автоматичне code splitting
- React Strict Mode
- SWC Minifier

### Hydration Warning Fix

Якщо у вашому браузері є розширення (Bitwarden, LastPass тощо), ви можете отримати hydration warnings. Проект включає:

- `suppressHydrationWarning` на основних контейнерах
- Dynamic imports для клієнтських компонентів
- Правильна конфігурація Next.js

Для клієнтських компонентів використовуй:

```tsx
// Dynamic import з ssr: false
import dynamic from 'next/dynamic'

const ClientComponent = dynamic(
  () => import('./ClientComponent'),
  { ssr: false }
)

// Або умовний рендер
function SafeComponent() {
  if (typeof window === 'undefined') return <ServerVersion />
  return <ClientVersion />
}
```

## 🚀 Швидкий старт

1. Клонуйте репозиторій
2. Встановіть залежності: `npm install`
3. Запустіть проект: `npm run dev`
4. Відкрийте `

## SEO & Metadata

- Всі метадані для сторінок (title, description) мають бути в `src/shared/config/seo.ts`
- На сторінці лише імпорт і експорт metadata (наприклад, `export const metadata = AboutUsMetadata`)
- Всі навігаційні тексти — англійською

**Приклад:**
```ts
// src/shared/config/seo.ts
export const AboutUsMetadata = generateMetadata({
  title: 'About Us',
  description: 'Learn more about our company, mission, and team.',
})
```