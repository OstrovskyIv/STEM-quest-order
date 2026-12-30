# 🐝 STEM Quest: Case #26 / «Дело №26»

### 🌍 Language / Язык

*Click on a section below to expand it / Нажмите на секцию ниже, чтобы развернуть её*

<details open>
<summary><strong>[ RU ] РУССКАЯ ВЕРСИЯ — ОБЗОР ПРОЕКТА</strong></summary>

<br>

Интерактивный образовательный веб-квест с навигацией по QR-кодам, разработанный на заказ для конкурса проектов БГПУ. Участники проходят 5 тематических станций, собирают буквы-улики и открывают доступ к финальному испытанию.

🔗 **Live Demo:** [Открыть веб-квест](https://ostrovskyiv.github.io/STEM-quest-order/#/)  
📱 **Генератор QR-кодов:** [Страница для печати и шаринга QR](https://ostrovskyiv.github.io/STEM-quest-order/#/qrcodes)

---

#### 🛠 Технологический стек

* **Core:** Vue 3 (`<script setup>`), TypeScript, Vite
* **State & Routing:** Pinia (с сохранением прогресса в `localStorage`), Vue Router (`WebHashHistory`)
* **Styling & UI:** Tailwind CSS v4, кастомные CSS-анимации, оптимизированная графика (`.webp`)
* **QR-интеграция:** библиотека `qrcode` (рендеринг на `<canvas>`), Web Share API, стили для печати (`@media print`)

---

#### ✨ Ключевая функциональность

* **5 тематических STEM-станций (`Science`, `Technology`, `Engineering`, `Art`, `Math`):** интерактивные тесты, сопоставление схем, ребусы, свайп-карточки и подсчёт статистики ошибок.
* **Геймификация и система доступа:** за прохождение каждой станции игрок получает букву (`П`, `Ч`, `Е`, `Л`, `А`), которая сохраняется в `Pinia` + `localStorage`. Финальный раздел (`Court`) автоматически разблокируется только после сбора всех 5 улик.
* **Встроенный генератор QR-кодов (`/qrcodes`):** динамическая генерация QR-ссылок для каждой станции с возможностью распечатать все коды одним кликом, скачать в PNG или отправить через нативное меню «Поделиться».
* **Лайтбокс для конспектов:** просмотр справочных материалов с плавным масштабированием (zoom) на мобильных устройствах и ПК.

---

#### 📂 Структура проекта

```text
bee-stem-quest/
├── public/images/       # Оптимизированные иллюстрации и конспекты (.webp)
└── src/
    ├── assets/          # Глобальные стили и keyframe-анимации
    ├── components/      # Шапка с индикатором собранных букв и фоновая анимация
    ├── router/          # Маршрутизация станций и страницы QR-кодов
    ├── stores/          # Pinia-хранилище прогресса и статистики
    └── views/           # Экраны всех 5 станций, финального суда и генератора QR
```

---

#### 🚀 Локальный запуск

```bash
cd bee-stem-quest
npm install
npm run dev
```

</details>

<details>
<summary><strong>[ US ] ENGLISH VERSION — PROJECT OVERVIEW</strong></summary>

<br>

An interactive educational web quest with QR-code navigation, developed as a custom order for a BSPU project competition. Players complete 5 themed STEM stations, collect letter clues, and unlock access to the final trial.

🔗 **Live Demo:** [Open Web Quest](https://ostrovskyiv.github.io/STEM-quest-order/#/)  
📱 **QR Code Generator:** [Print & Share QR Codes](https://ostrovskyiv.github.io/STEM-quest-order/#/qrcodes)

---

#### 🛠 Tech Stack

* **Core:** Vue 3 (`<script setup>`), TypeScript, Vite
* **State & Routing:** Pinia (with `localStorage` persistence), Vue Router (`WebHashHistory`)
* **Styling & UI:** Tailwind CSS v4, custom CSS keyframe animations, optimized `.webp` assets
* **QR Integration:** `qrcode` library (`<canvas>` rendering), Web Share API, print media styles (`@media print`)

---

#### ✨ Key Features

* **5 Themed STEM Stations (`Science`, `Technology`, `Engineering`, `Art`, `Math`):** interactive quizzes, diagram matching, visual puzzles, swipeable sample cards, and mistake tracking.
* **Gamification & Access Control:** completing each station rewards a secret letter (`П`, `Ч`, `Е`, `Л`, `А`) stored in `Pinia` + `localStorage`. The final stage (`Court`) unlocks automatically once all 5 clues are collected.
* **Built-in QR Code Generator (`/qrcodes`):** dynamically generates QR links for every station with one-click batch printing, PNG download, and native mobile sharing via Web Share API.
* **Interactive Lightbox:** zoomable reference notes and diagrams optimized for both mobile and desktop screens.

---

#### 📂 Project Structure

```text
bee-stem-quest/
├── public/images/       # Optimized illustrations and reference notes (.webp)
└── src/
    ├── assets/          # Global styles and keyframe animations
    ├── components/      # Progress header with collected letters & background animation
    ├── router/          # Station and QR generator routing
    ├── stores/          # Pinia store for game progress and error statistics
    └── views/           # Views for all 5 stations, final trial, and QR generator
```

---

#### 🚀 Local Setup

```bash
cd bee-stem-quest
npm install
npm run dev
```

</details>
