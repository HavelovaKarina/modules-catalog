import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Каталог модулей',
  description: 'Практическая работа РПМ — поток 09:00',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg text-blue-600">
              Каталог модулей
            </Link>
            <nav className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-blue-600">
                Главная
              </Link>
              <Link href="/about" className="hover:text-blue-600">
                О проекте
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white py-4 text-center text-sm font-semibold text-slate-700">
          Хавелова Карина Юрьевна | Группа: 02-23.исип.оф.9 | Поток: 09:00
        </footer>
      </body>
    </html>
  );
}
