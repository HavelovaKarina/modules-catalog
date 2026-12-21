import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-3">404 — Модуль не найден</h1>
      <p className="text-slate-600 mb-6">
        Модуля с таким ID не существует. Проверьте адрес или вернитесь в каталог.
      </p>
      <Link
        href="/"
        className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700"
      >
        ← Назад к каталогу
      </Link>
    </div>
  );
}
