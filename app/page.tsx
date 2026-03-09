import Link from 'next/link'
import { chapters, allQuestions } from '@/lib/questions'
import DailyCard from '@/components/DailyCard'

const colorMap: Record<string, { card: string; badge: string; num: string }> = {
  blue:   { card: 'border-blue-300 hover:border-blue-500 hover:bg-blue-50',   badge: 'bg-blue-100 text-blue-700',   num: 'text-blue-500' },
  green:  { card: 'border-green-300 hover:border-green-500 hover:bg-green-50', badge: 'bg-green-100 text-green-700', num: 'text-green-500' },
  purple: { card: 'border-purple-300 hover:border-purple-500 hover:bg-purple-50', badge: 'bg-purple-100 text-purple-700', num: 'text-purple-500' },
  orange: { card: 'border-orange-300 hover:border-orange-500 hover:bg-orange-50', badge: 'bg-orange-100 text-orange-700', num: 'text-orange-500' },
  red:    { card: 'border-red-300 hover:border-red-500 hover:bg-red-50',       badge: 'bg-red-100 text-red-700',     num: 'text-red-500' },
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">SQL クイズ</h1>
          <p className="text-gray-500 text-sm">NEC SQL入門講座（2026年3月）の復習アプリ</p>
        </div>

        {/* 毎日5問カード */}
        <div className="mb-6">
          <DailyCard />
        </div>

        {/* SQL実記述練習カード */}
        <div className="mb-6">
          <Link
            href="/practice"
            className="block bg-white border-2 border-indigo-300 hover:border-indigo-500 hover:bg-indigo-50 rounded-2xl px-6 py-5 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl">🖊️</span>
                <div>
                  <div className="font-semibold text-gray-900 text-base">SQL 実記述練習（20問）</div>
                  <div className="text-xs text-gray-400 mt-0.5">実際にSQLを書いて実行できる</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-indigo-100 text-indigo-700">
                  20問
                </span>
                <span className="text-gray-300 text-lg">›</span>
              </div>
            </div>
          </Link>
        </div>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-1">章ごとに練習する</p>
        </div>

        <div className="space-y-3">
          {chapters.map((chapter) => {
            const count = allQuestions[chapter.id]?.length ?? 0
            const c = colorMap[chapter.color]
            return (
              <Link
                key={chapter.id}
                href={`/quiz/${chapter.id}`}
                className={`block bg-white border-2 rounded-2xl px-6 py-5 transition-all duration-200 shadow-sm hover:shadow-md ${c.card}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className={`text-2xl font-black ${c.num}`}>{chapter.id}</span>
                    <div>
                      <div className="font-semibold text-gray-900 text-base">{chapter.subtitle}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{chapter.title}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${c.badge}`}>
                      {count}問
                    </span>
                    <span className="text-gray-300 text-lg">›</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/quiz/all"
            className="inline-block bg-gray-900 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors duration-200 text-sm"
          >
            全章まとめて挑戦する
          </Link>
        </div>
      </div>
    </main>
  )
}
