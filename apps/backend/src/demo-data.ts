import type { MeetingType } from './generated/index.ts'

// Демо-типы встреч, которыми сервер заполняет хранилище при запуске (#36).
// Данные живут в памяти процесса (D-06): после перезапуска или сна сервиса
// каталог иначе пуст, и гость не может дойти до календаря.
// buildApp() по умолчанию создаёт пустое хранилище — тесты от этого не зависят.
export const DEMO_MEETING_TYPES: MeetingType[] = [
  {
    id: 'intro-call',
    title: 'Знакомство',
    description: 'Короткий звонок, чтобы познакомиться и обсудить задачу.',
    durationMinutes: 30,
  },
  {
    id: 'consultation',
    title: 'Консультация',
    description: 'Подробный разбор вопроса.',
    durationMinutes: 60,
  },
]
