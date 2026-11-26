// The access code ships inside the built JavaScript bundle, so anyone who opens
// dev tools can read it. This is a courtesy lock for sharing the portfolio with
// clients and companies — it is not security. Keep the real value in
// .env.production (gitignored) rather than in this file.
export const SITE_PASSWORD = import.meta.env.VITE_SITE_PASSWORD || 'duart2026'

// Set VITE_GATE_DISABLED=true in .env.local so local work is not gated.
export const GATE_DISABLED = import.meta.env.VITE_GATE_DISABLED === 'true'

export const GATE_STORAGE_KEY = 'duart-access'

// How long a "remember me" unlock lasts.
export const GATE_REMEMBER_DAYS = 30
