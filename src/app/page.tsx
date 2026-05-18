'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { getOrCreateSessionId } from '@/lib/session';
import { STATES } from '@/lib/schema';
import { makeProgressKey } from '@/lib/types';
import { exportCsv } from '@/lib/stats';
import type { CellState, ProgressMap } from '@/lib/types';
import SiteHeader from '@/components/SiteHeader';
import Dashboard from '@/components/Dashboard';
import Legend from '@/components/Legend';
import CategoriesList from '@/components/CategoriesList';

export default function Home() {
  const [progress, setProgress] = useState<ProgressMap>(new Map());
  const [name, setName] = useState('');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const sessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    async function init() {
      const sessionId = getOrCreateSessionId();
      sessionIdRef.current = sessionId;

      await fetch('/api/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      const res = await fetch(`/api/progress?session=${sessionId}`);
      const data = await res.json();
      const map: ProgressMap = new Map();
      for (const cell of data.cells) {
        map.set(makeProgressKey(cell.categoryId, cell.rowName, cell.colIndex), cell.state);
      }
      setProgress(map);
      setReady(true);
    }
    init();
  }, []);

  const handleNameChange = useCallback(async (newName: string) => {
    setName(newName);
    const sessionId = sessionIdRef.current;
    if (!sessionId) return;
    await fetch('/api/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, name: newName }),
    });
  }, []);

  const handleCellClick = useCallback(
    async (categoryId: string, rowName: string, colIndex: number) => {
      const sessionId = sessionIdRef.current;
      if (!sessionId) return;

      const key = makeProgressKey(categoryId, rowName, colIndex);
      const current = progress.get(key) ?? 'unset';
      const nextIdx = (STATES.indexOf(current) + 1) % STATES.length;
      const next = STATES[nextIdx];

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
    [progress]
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
    const sessionId = sessionIdRef.current;
    if (!sessionId) return;
    if (!confirm('Reset all your responses? This cannot be undone.')) return;

    await fetch(`/api/progress?session=${sessionId}`, { method: 'DELETE' });
    setProgress(new Map());
    setLastSaved(null);
  }, []);

  if (!ready) return null;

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
