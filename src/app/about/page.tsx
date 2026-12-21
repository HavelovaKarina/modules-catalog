import Link from 'next/link';

export const metadata = { title: 'О проекте' };

export default function AboutPage() {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-3">О проекте</h1>
      <p className="text-slate-600 mb-4">
        Учебный каталог модулей, разработанный на Next.js (App Router),
        TypeScript и Tailwind CSS. Реализованы поиск, фильтрация по направлению,
        сортировка по количеству часов, динамические страницы модулей и
        сохранение избранного в localStorage.
      </p>
      <p className="text-slate-900 font-semibold mb-4">
        Выполнила: Хавелова Карина Юрьевна, группа 02-23.исип.оф.9, поток 09:00
      </p>
      <Link href="/" className="text-blue-600 text-sm hover:underline">
        ← Назад к каталогу
      </Link>
    </section>
  );
}
