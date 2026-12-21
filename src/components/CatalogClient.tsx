'use client';

import { useEffect, useMemo, useState } from 'react';
import { ModuleCard } from './ModuleCard';
import type { CourseModule, ModuleTrack } from '@/data/modules';

interface CatalogClientProps {
  initialModules: CourseModule[];
}

type TrackFilter = 'Все' | ModuleTrack;

const TRACKS: TrackFilter[] = ['Все', 'Frontend', 'Backend', 'Инструменты'];
const STORAGE_KEY = 'favorite_modules';

export function CatalogClient({ initialModules }: CatalogClientProps) {
  const [search, setSearch] = useState('');
  const [track, setTrack] = useState<TrackFilter>('Все');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setFavorites(parsed.map(Number).filter((n) => !Number.isNaN(n)));
        }
      }
    } catch {
      // игнорируем ошибку парсинга
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites, isHydrated]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredModules = useMemo(() => {
    const query = search.trim().toLowerCase();

    return initialModules
      .filter((m) => m.title.toLowerCase().includes(query))
      .filter((m) => (track === 'Все' ? true : m.track === track))
      .filter((m) => (onlyFavorites ? favorites.includes(m.id) : true))
      .sort((a, b) =>
        sortOrder === 'asc' ? a.hours - b.hours : b.hours - a.hours
      );
  }, [initialModules, search, track, onlyFavorites, favorites, sortOrder]);

  return (
    <section className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск по названию модуля..."
          className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={track}
          onChange={(e) => setTrack(e.target.value as TrackFilter)}
          className="border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
        >
          {TRACKS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
          className="border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
        >
          <option value="asc">Часы: по возрастанию</option>
          <option value="desc">Часы: по убыванию</option>
        </select>

        <label className="flex items-center gap-2 text-sm cursor-pointer whitespace-nowrap">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => setOnlyFavorites(e.target.checked)}
            className="accent-blue-600"
          />
          Только избранное ({favorites.length})
        </label>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
        <span>
          Найдено модулей:{' '}
          <strong className="text-slate-900">{filteredModules.length}</strong>
        </span>
        <span>
          В избранном:{' '}
          <strong className="text-amber-600">{favorites.length}</strong>
        </span>
      </div>

      {filteredModules.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
          <p className="text-lg font-medium text-slate-700">
            Модули не найдены
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Попробуйте изменить поисковый запрос, направление или снять фильтр
            избранного.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              isFavorite={favorites.includes(module.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}
