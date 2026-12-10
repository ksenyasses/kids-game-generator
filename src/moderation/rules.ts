// Базовая модерация для демо (ФТ-6).
// Проверять перед публикацией: ник, prompt, title, тексты.

const URL_RE = /(https?:\/\/|www\.|[a-z0-9-]+\.(ru|com|net|org|io|gg|me)\b)/i;
const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const PHONE_RE = /(\+?\d[\s\-()]{0,2}){7,}/;

const BANNED_WORDS = [
  // TODO: добавить базовый список неподходящих слов для демо
];

export type ModerationResult = { ok: true } | { ok: false; reason: string };

export function validateContent(text: string): ModerationResult {
  const value = (text || '').trim();
  if (!value) return { ok: true };
  if (URL_RE.test(value)) return { ok: false, reason: 'Ссылки нельзя использовать.' };
  if (EMAIL_RE.test(value)) return { ok: false, reason: 'Email указывать нельзя.' };
  if (PHONE_RE.test(value)) return { ok: false, reason: 'Телефон указывать нельзя.' };
  const lower = value.toLowerCase();
  for (const word of BANNED_WORDS) {
    if (word && lower.includes(word)) return { ok: false, reason: 'Текст содержит неподходящие слова.' };
  }
  return { ok: true };
}
