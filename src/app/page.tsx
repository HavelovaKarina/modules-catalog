import { CatalogClient } from '@/components/CatalogClient';
import { COURSE_MODULES } from '@/data/modules';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Каталог учебных модулей
        </h1>
        <p className="text-slate-600 mt-1">
          Поиск, фильтрация по направлению, сортировка по часам и избранное с
          сохранением в браузере.
        </p>
      </div>

      <CatalogClient initialModules={COURSE_MODULES} />
    </div>
  );
}
