# про.бьюти

Адаптивный сайт студии красоты на Vite.

## Запуск

```bash
npm install
npm run dev
```

## Supabase

Скопируйте `.env.example` в `.env.local` для локальной разработки и укажите URL
проекта и его публичный anon/publishable key. Не используйте `service_role` key
в браузере и не добавляйте ключи в Git.

Для GitHub Pages добавьте в **Settings → Secrets and variables → Actions**
секреты `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY`. Следующая сборка применит их.
Выполните `supabase/schema.sql` в SQL Editor проекта Supabase.

В Supabase откройте **Authentication → URL Configuration** и укажите
`https://zothed.github.io/pro.beuty-final/` как Site URL и Redirect URL.

Пока переменные не заданы, форма записи использует локальное хранилище браузера.

## Публикация

GitHub Actions собирает сайт командой `npm run build` и публикует `dist` в GitHub Pages
при каждом обновлении `main`. На GitHub Pages Vite использует путь проекта
`/pro.beuty-final/`; локальная разработка продолжает работать с корневого адреса.