// Project codes ship inside the built JavaScript bundle, so anyone who opens
// dev tools can read them. This is a courtesy lock for sharing client work with
// the people it was meant for — it is not security. Keep the real value in
// .env.production (gitignored) rather than in this file.
export const DEFAULT_PROJECT_PASSWORD = import.meta.env.VITE_PROJECT_PASSWORD || 'duart2026'

// Set VITE_ACCESS_DISABLED=true in .env.local so local work is never gated.
export const ACCESS_DISABLED = import.meta.env.VITE_ACCESS_DISABLED === 'true'

export const ACCESS_STORAGE_KEY = 'duart-project-access'

// How long a "remember me" unlock lasts.
export const ACCESS_REMEMBER_DAYS = 30
