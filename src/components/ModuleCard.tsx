import Link from 'next/link';
import type { CourseModule } from '@/data/modules';

interface ModuleCardProps {
  module: CourseModule;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function ModuleCard({
  module,
  isFavorite,
  onToggleFavorite,
}: ModuleCardProps) {
  return (
    <article className="relative bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <Link
        href={`/modules/${module.id}`}
        className="absolute inset-0 rounded-2xl"
        aria-label={`Открыть модуль ${module.title}`}
      />

      <div className="relative pointer-events-none">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold text-lg leading-snug text-slate-900">
            {module.title}
          </h2>

          <button
            type="button"
            onClick={() => onToggleFavorite(module.id)}
            aria-label={
              isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'
            }
            className={`relative pointer-events-auto z-10 text-2xl leading-none transition-colors ${
              isFavorite
                ? 'text-amber-500'
                : 'text-slate-300 hover:text-amber-400'
            }`}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-50 text-blue-700">
            {module.track}
          </span>
          <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700">
            {module.hours} ч
          </span>
          <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-50 text-emerald-700">
            {module.level}
          </span>
        </div>

        <p className="mt-3 text-sm text-slate-600">{module.shortDesc}</p>
      </div>

      <div className="relative pointer-events-none mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-400">ID: {module.id}</span>
        <span className="text-sm font-medium text-blue-600">
          Подробнее →
        </span>
      </div>
    </article>
  );
}
