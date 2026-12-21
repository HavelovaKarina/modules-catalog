import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COURSE_MODULES } from '@/data/modules';

export const instant = false;

interface ModulePageProps {
  params: Promise<{ id: string }>;
}

export default async function ModuleDetailPage({ params }: ModulePageProps) {
  const { id } = await params;
  const moduleItem = COURSE_MODULES.find((m) => String(m.id) === id);

  if (!moduleItem) {
    notFound();
  }

  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-6 max-w-3xl">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← Назад к каталогу
      </Link>

      <h1 className="text-2xl font-bold mt-4">{moduleItem.title}</h1>

      <div className="flex flex-wrap gap-2 mt-3">
        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-50 text-blue-700">
          {moduleItem.track}
        </span>
        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700">
          {moduleItem.hours} ч
        </span>
        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-50 text-emerald-700">
          {moduleItem.level}
        </span>
      </div>

      <p className="mt-4 text-slate-700 leading-relaxed">
        {moduleItem.fullDesc}
      </p>

      <div className="mt-6">
        <h2 className="font-semibold text-lg mb-2">Темы модуля</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
          {moduleItem.topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
