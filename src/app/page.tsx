'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { getStoredSessionId, storeSessionId } from '@/lib/session';
import { STATES } from '@/lib/schema';
import { makeProgressKey } from '@/lib/types';
import { exportCsv } from '@/lib/stats';
import type { CellState, ProgressMap } from '@/lib/types';
import PinGate from '@/components/PinGate';
import SiteHeader from '@/components/SiteHeader';
import Dashboard from '@/components/Dashboard';
import Legend from '@/components/Legend';
import CategoriesList from '@/components/CategoriesList';

export default function Home() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [progress, setProgress] = useState<ProgressMap>(new Map());
  const [name, setName] = useState('');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [appReady, setAppReady] = useState(false);
  // true once we've checked localStorage (avoids flash of PIN gate on return visits)
  const [storageChecked, setStorageChecked] = useState(false);

  useEffect(() => {
    const stored = getStoredSessionId();
    if (stored) {
      unlock(stored);
    } else {
      setStorageChecked(true);
    }
  }, []);

  async function unlock(id: string) {
    storeSessionId(id);
    setSessionId(id);

    await fetch('/api/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: id }),
    });

    const res = await fetch(`/api/progress?session=${id}`);
    const data = await res.json();
    const map: ProgressMap = new Map();
    for (const cell of data.cells) {
      map.set(makeProgressKey(cell.categoryId, cell.rowName, cell.colIndex), cell.state);
    }
    setProgress(map);
    setAppReady(true);
    setStorageChecked(true);
  }

  const handleNameChange = useCallback(
    async (newName: string) => {
      setName(newName);
      if (!sessionId) return;
      await fetch('/api/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, name: newName }),
      });
    },
    [sessionId]
  );

  const handleCellClick = useCallback(
    async (categoryId: string, rowName: string, colIndex: number) => {
      if (!sessionId) return;
      const key = makeProgressKey(categoryId, rowName, colIndex);
      const current = progress.get(key) ?? 'unset';
      const next = STATES[(STATES.indexOf(current) + 1) % STATES.length];

      setProgress((prev) => {
        const updated = new Map(prev);
        if (next === 'unset') updated.delete(key);
        else updated.set(key, next as CellState);
        return updated;
      });

      await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, categoryId, rowName, colIndex, state: next }),
      });

      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastSaved(`Saved · ${time}`);
    },
    [sessionId, progress]
  );

  const handleExport = useCallback(() => {
    const csv = exportCsv(progress, name);
    const safeName = (name || 'anonymous').replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const date = new Date().toISOString().slice(0, 10);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `caged_audit_${safeName}_${date}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [progress, name]);

  const handleReset = useCallback(async () => {
    if (!sessionId) return;
    if (!confirm('Reset all your responses? This cannot be undone.')) return;
    await fetch(`/api/progress?session=${sessionId}`, { method: 'DELETE' });
    setProgress(new Map());
    setLastSaved(null);
  }, [sessionId]);

  // Avoid flash: don't render anything until we've read localStorage
  if (!storageChecked) return null;

  if (!appReady) return <PinGate onUnlock={unlock} />;

  return (
    <>
      <SiteHeader
        name={name}
        onNameChange={handleNameChange}
        onExport={handleExport}
        onReset={handleReset}
        lastSaved={lastSaved}
      />
      <Dashboard progress={progress} />
      <Legend />
      <CategoriesList progress={progress} onCellClick={handleCellClick} />
      <p
        style={{
          maxWidth: 1200,
          margin: '24px auto 0',
          padding: '0 32px',
          fontSize: 12,
          color: 'var(--ink-faint)',
          lineHeight: 1.6,
        }}
      >
        Your responses are saved to the server. Use <strong>Export results</strong> to download a
        snapshot you can share with your mentor.
      </p>
    </>
  );
}
