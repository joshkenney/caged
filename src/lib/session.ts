'use client';

const KEY = 'caged_session_id';
const SALT = 'caged-filing-cabinet-v1';

export async function hashPin(pin: string): Promise<string> {
  const data = new TextEncoder().encode(SALT + pin.trim());
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function getStoredSessionId(): string | null {
  return localStorage.getItem(KEY);
}

export function storeSessionId(id: string): void {
  localStorage.setItem(KEY, id);
}

export function clearSessionId(): void {
  localStorage.removeItem(KEY);
}
