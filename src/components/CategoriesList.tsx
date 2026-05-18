'use client';

import { useState } from 'react';
import { CATEGORIES } from '@/lib/schema';
import type { ProgressMap } from '@/lib/types';
import CategoryCard from './CategoryCard';
import styles from './CategoriesList.module.css';

interface Props {
  progress: ProgressMap;
  onCellClick: (categoryId: string, rowName: string, colIndex: number) => void;
}

export default function CategoriesList({ progress, onCellClick }: Props) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  function toggleCategory(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section className={styles.categories}>
      {CATEGORIES.map((cat) => (
        <CategoryCard
          key={cat.id}
          category={cat}
          progress={progress}
          isOpen={openIds.has(cat.id)}
          onToggle={() => toggleCategory(cat.id)}
          onCellClick={onCellClick}
        />
      ))}
    </section>
  );
}
