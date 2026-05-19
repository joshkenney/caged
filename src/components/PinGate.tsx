'use client';

import { useState, useRef } from 'react';
import { hashPin } from '@/lib/session';
import styles from './PinGate.module.css';

interface Props {
  onUnlock: (sessionId: string) => void;
}

export default function PinGate({ onUnlock }: Props) {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    setLoading(true);
    const sessionId = await hashPin(pin);
    onUnlock(sessionId);
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.box}>
        <div className={styles.eyebrow}>Curriculum Audit · CAGED System</div>
        <div className={styles.title}>The Filing Cabinet</div>
        <p className={styles.lede}>
          Enter a passphrase to load your progress. Use the same passphrase on any device to pick up where you left off.
        </p>
        <form onSubmit={handleSubmit}>
          <label className={styles.label} htmlFor="pin">
            Passphrase
          </label>
          <input
            ref={inputRef}
            id="pin"
            type="password"
            className={styles.input}
            placeholder="your passphrase"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            autoFocus
            autoComplete="off"
            spellCheck={false}
          />
          <button className={styles.btn} type="submit" disabled={!pin.trim() || loading}>
            {loading ? 'Loading…' : 'Continue'}
          </button>
        </form>
        <p className={styles.hint}>
          Your passphrase is never sent to the server — only a hash of it is used to identify your session.
        </p>
      </div>
    </div>
  );
}
