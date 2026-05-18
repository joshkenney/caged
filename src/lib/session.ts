'use client';

import { nanoid } from 'nanoid';

const KEY = 'caged_session_id';

export function getOrCreateSessionId(): string {
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = nanoid(16);
    localStorage.setItem(KEY, id);
  }
  return id;
}
