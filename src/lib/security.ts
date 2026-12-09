/**
 * HABITALL Security & Anti-Bot Defense Module
 * - XSS input sanitization
 * - Honeypot bot trap detection
 * - Client-side rate limiting & throttling
 * - Colombian phone number validator
 */

/**
 * Strips HTML tags, script tags, event handlers, and dangerous characters to prevent XSS.
 */
export function sanitizeInput(input: string | null | undefined): string {
  if (!input) return '';
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>?/gm, '') // Remove HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/data:/gi, '') // Remove data: protocol
    .replace(/vbscript:/gi, '')
    .replace(/on\w+\s*=/gi, '') // Remove onclick, onload, etc.
    .trim();
}

/**
 * Validates that an image URL is either a valid HTTPS URL or a safe local /projects/ path.
 */
export function isValidImageUrl(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) return false;

  if (trimmed.startsWith('/projects/')) {
    return !trimmed.includes('..') && !trimmed.startsWith('//');
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validates and cleans Colombian mobile numbers (10 digits starting with 3).
 */
export function validateColombianPhone(phone: string): { isValid: boolean; cleanPhone: string; error?: string } {
  const digitsOnly = (phone || '').replace(/\D/g, '');
  
  // If user entered +57310..., strip country code 57 if length is 12
  let clean = digitsOnly;
  if (digitsOnly.startsWith('57') && digitsOnly.length === 12) {
    clean = digitsOnly.substring(2);
  }

  if (clean.length !== 10) {
    return {
      isValid: false,
      cleanPhone: clean,
      error: 'El número debe contener 10 dígitos (ej: 310 456 7890).'
    };
  }

  if (!clean.startsWith('3')) {
    return {
      isValid: false,
      cleanPhone: clean,
      error: 'Los números de celular en Colombia deben comenzar por 3 (ej: 310, 320, 315).'
    };
  }

  return {
    isValid: true,
    cleanPhone: clean
  };
}

/**
 * Checks if the invisible honeypot field has been filled by an automated bot.
 */
export function isHoneypotTriggered(value: string | undefined | null): boolean {
  return Boolean(value && value.trim().length > 0);
}

/**
 * Rate Limiting helper to block rapid automated spam requests.
 * @param actionKey Unique identifier for the action (e.g. 'quote_submit', 'consign_submit')
 * @param maxAttempts Max allowed submissions in the time window
 * @param windowSeconds Window length in seconds
 */
export function checkRateLimit(
  actionKey: string,
  maxAttempts: number = 3,
  windowSeconds: number = 60
): { allowed: boolean; remainingSeconds: number } {
  try {
    const storageKey = `habitall_ratelimit_${actionKey}`;
    const now = Date.now();
    const raw = sessionStorage.getItem(storageKey);
    let timestamps: number[] = raw ? JSON.parse(raw) : [];

    // Filter out timestamps older than the window
    const windowMs = windowSeconds * 1000;
    timestamps = timestamps.filter(t => now - t < windowMs);

    if (timestamps.length >= maxAttempts) {
      const oldestInWindow = timestamps[0];
      const remainingSeconds = Math.ceil((oldestInWindow + windowMs - now) / 1000);
      return { allowed: false, remainingSeconds: Math.max(1, remainingSeconds) };
    }

    // Add current timestamp and save
    timestamps.push(now);
    sessionStorage.setItem(storageKey, JSON.stringify(timestamps));
    return { allowed: true, remainingSeconds: 0 };
  } catch {
    // If sessionStorage is unavailable, fail open safely
    return { allowed: true, remainingSeconds: 0 };
  }
}
