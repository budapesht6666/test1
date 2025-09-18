# Mantine Todo (Next.js)

Простой todo-лист на Next.js с использованием компонентов Mantine.

## Стек

- Next.js (App Router)
- React 18 (TypeScript)
- Mantine (`@mantine/core`, `@mantine/hooks`, `@mantine/notifications`)
- Иконки: `@tabler/icons-react`

## Возможности

- Добавление, отметка выполнения, удаление задач
- Фильтры: все / активные / выполненные
- Сохранение задач в `localStorage`
- Переключение светлой/тёмной темы

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Режим разработки
npm run dev

# Сборка продакшн
npm run build
npm start
```

Приложение стартует на `http://localhost:3000`.

## Структура

- `src/app/layout.tsx` — провайдеры Mantine и Notifications
- `src/app/providers.tsx` — обёртка с `MantineProvider`
- `src/app/page.tsx` — UI todo-листа

## Заметки

- Данные хранятся в `localStorage` браузера и не синхронизируются между устройствами.
- Для инициализации темы используется предпочтение системы при первом рендере.

## Лицензия

MIT