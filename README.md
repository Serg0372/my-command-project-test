# 🧵 Vyshyvanka Vibes — Traditional Ukrainian Artistry

Сучасний адаптивний лендінг для бренду вишиванок **Vyshyvanka Vibes**, реалізований у стилі Mobile First з акцентом на автентичну естетику, високу продуктивність, доступність (A11y) та зручну взаємодію на всіх пристроях. Проєкт демонструє командну роботу над версткою, оптимізацією медіа-ресурсів та інтерактивними елементами на базі Vite.

- **Live Demo:** https://serg0372.github.io/my-command-project-test/
- **Repository:** https://github.com/Serg0372/my-command-project-test
- **Figma:** [Vyshyvanka Vibes — Design Layout](https://www.figma.com/design/sEOuBSPr8l7UyOPgdtCP76/04-Vyshyvanka-Vibes--Copy-?node-id=15092-1297&t=xuJ8rbAZPRo1spGf-0)


## 📊 Результати аудиту (PageSpeed Insights)

Звіт від 31.12.2026 (00:44 EET):

| Метрика | Мобільна версія | Десктопна версія |
| :--- | :---: | :---: |
| Ефективність | 96 | 100 |
| Доступність | 100 | 96 |
| Оптимальні методи | 100 | 100 |
| Оптимізація пошукових систем | 100 | 100 |
| Агентний вебперегляд | 2/2 | 2/2 |

> **Примітка щодо десктопної доступності (96 замість 100):** ключові семантичні та навігаційні вимоги виконано, а відмінності між мобільним і десктопним звітами пов'язані з деталями контрастності чи оформлення окремих елементів у вихідному макеті. За потреби показник можна точково підтягнути коригуванням кольорових токенів у CSS.

## 🌐 Інфраструктурні особливості

- **Кешування (TTL):** тривалість кешування статичних ресурсів визначається інфраструктурою GitHub Pages і не змінюється на рівні вихідного коду проєкту.
- **Базовий шлях збірки:** проєкт збирається з префіксом `--base=/my-command-project-test/` для коректної роботи активів на GitHub Pages.

## 🎯 Ключові цілі

- **Mobile First:** коректне відображення від 320px з адаптацією композиції для Tablet (768px) та Desktop (1280px+).
- **Typography & Motion:** робота зі шрифтом `Manrope` (`font-display: swap`), неблокуюче завантаження стилів та плавні анімації появи секцій через AOS.
- **Catalog & Interactive UX:** картки колекції з прокручуваними оверлейними панелями (`.card-back`), карусель у Hero, відеопрезентація та форма замовлення.
- **Performance:** узгодження `<picture>` / `media` для мобільних, планшетних і десктопних асетів, `fetchpriority="high"` для першого кадру, відкладене завантаження другорядних зображень і мінімізація збірки Vite.

## 🛠 Технологічний стек

- **HTML5** — семантична розмітка, модульні шаблони (`src/partials/`) та доступні атрибути для навігації, мобільного меню й інтерактивних елементів.
- **CSS3** — покомпонентні стилі для кожної секції (`src/css/`), Flexbox і Grid, адаптивні медіа-запити, `reset.css` / `modern-normalize` та анімації переходів.
- **Responsive & Retina** — адаптація під Mobile, Tablet та Desktop із використанням `<picture>`, `srcset` (`1x`, `2x`) і медіа-умов.
- **JavaScript (ES Modules)** — логіка каруселі (`script-carousel.js`), мобільного меню, інтерактивних карток та ініціалізація AOS (`main.js`).
- **Vite** — швидка розробка з HMR та оптимізована продакшн-збірка (`vite build --base=/my-command-project-test/`).
- **SVG Sprites** — єдиний спрайт `icons.svg` для інтерфейсу та соцмереж.

## 🚀 Технічні особливості

- **Адаптивність:** узгоджені медіа-запити у `<picture>` для коректного підбору зображень на мобільних, планшетних і десктопних екранах без зайвого трафіку.
- **Collection Cards (`.our-collection`):** прокручувані інформаційні панелі (`.card-back`), що запобігають обрізанню тексту на малих і середніх екранах.
- **Hero Carousel & Media:** карусель образів у першому екрані з пріоритетом завантаження головного кадру та `preload="metadata"` для відео `vishivanka.mp4`.
- **Інтерактивне меню:** мобільна навігація (`burger-menu.html`) з плавною анімацією та контролем прокручування сторінки.
- **Навігація скролом:** кнопки швидкого переміщення (`button-up-down.html`).
- **Order Section:** форма замовлення (`your-order.html`) та візуальний супровід, підготовлені до подальшої інтеграції.
- **Testimonials:** адаптивна сітка відгуків клієнтів із ретина-портретами.

## 📁 Структура проєкту

```text
src/
├── css/
│   ├── about-us.css
│   ├── burger-menu.css
│   ├── button-up-down.css
│   ├── footer.css
│   ├── header.css
│   ├── hero.css
│   ├── our-collection.css
│   ├── reset.css
│   ├── styles.css
│   ├── testimonials.css
│   ├── video-hero.css
│   └── your-order.css
├── img/
│   ├── about/
│   ├── collection/
│   ├── hero/          # desk/, mob/, tab/
│   ├── order/
│   ├── ornaments/
│   ├── testimonials/
│   ├── icons.svg
│   └── logo.svg
├── partials/
│   ├── about-us.html
│   ├── burger-menu.html
│   ├── button-up-down.html
│   ├── footer.html
│   ├── header.html
│   ├── hero.html
│   ├── our-collection.html
│   ├── testimonials.html
│   ├── video-hero.html
│   └── your-order.html
├── public/
│   └── favicon.svg
├── video/
│   ├── istockphoto-1608724562-640_adpp_is.mp4
│   ├── v1.mp4
│   └── vishivanka.mp4
├── index.html
├── main.js
└── script-carousel.js
