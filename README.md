# про.бьюти

Адаптивный сайт студии красоты на Vite.

## Запуск

```bash
npm install
npm run dev
```

## Supabase

Скопируйте `.env.example` в `.env` и укажите URL и anon key проекта.
Затем выполните SQL из `supabase/schema.sql` в SQL Editor Supabase.

Без переменных Supabase форма записи сохраняет заявки локально в браузере.

## Публикация

GitHub Actions собирает сайт командой `npm run build` и публикует `dist` в GitHub Pages
при каждом обновлении `main`. На GitHub Pages Vite использует путь проекта
`/pro.beuty-final/`; локальная разработка продолжает работать с корневого адреса.