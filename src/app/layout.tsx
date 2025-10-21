import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CalendarDays, CheckSquare, ListTodo } from "lucide-react";

export const metadata: Metadata = {
  title: "Todo App - クリーンアーキテクチャー",
  description: "Next.js, TypeScript, Prisma, SQLite, shadcn/uiで構築されたTodoアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={cn("min-h-screen bg-background font-sans")}>
        <div className="flex min-h-screen">
          <aside className="w-64 border-r bg-card p-6">
            <h1 className="text-2xl font-bold mb-8">Todo App</h1>
            <nav className="space-y-2">
              <Link
                href="/"
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors"
              >
                <CheckSquare className="h-5 w-5" />
                <span>タスク</span>
              </Link>
              <Link
                href="/calendar"
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors"
              >
                <CalendarDays className="h-5 w-5" />
                <span>カレンダー</span>
              </Link>
              <Link
                href="/weekly"
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors"
              >
                <ListTodo className="h-5 w-5" />
                <span>週間タスク</span>
              </Link>
            </nav>
          </aside>
          <main className="flex-1 p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
