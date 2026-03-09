'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { QuizResult } from '@/lib/types'

export default function ResultPage() {
  const [result, setResult] = useState<QuizResult | null>(null)
  const [openIds, setOpenIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    const raw = sessionStorage.getItem('quizResult')
    if (raw) setResult(JSON.parse(raw))
  }, [])

  if (!result) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">結果データがありません</p>
          <Link href="/" className="text-blue-600 hover:underline">トップへ戻る</Link>
        </div>
      </main>
    )
  }

  const correct = result.answers.filter((a) => a.isCorrect).length
  const total = result.questions.length
  const pct = Math.round((correct / total) * 100)

  function toggleOpen(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  let message = ''
  let messageCls = ''
  if (pct === 100) { message = '満点！完璧です'; messageCls = 'text-green-600' }
  else if (pct >= 80) { message = 'よくできました！'; messageCls = 'text-blue-600' }
  else if (pct >= 60) { message = 'もう少し！復習しましょう'; messageCls = 'text-orange-500' }
  else { message = '要復習です。もう一度挑戦！'; messageCls = 'text-red-500' }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-sm text-gray-400 mb-1">{result.chapterTitle}</p>
          <p className="text-6xl font-black text-gray-900 mb-1">{correct}<span className="text-2xl text-gray-400"> / {total}</span></p>
          <p className="text-lg font-semibold text-gray-500 mb-2">{pct}%</p>
          <p className={`font-semibold text-base ${messageCls}`}>{message}</p>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="font-semibold text-gray-700 text-sm px-1">問題ごとの結果</h2>
          {result.questions.map((q, i) => {
            const answer = result.answers.find((a) => a.questionId === q.id)
            const isCorrect = answer?.isCorrect ?? false
            const isOpen = openIds.has(q.id)
            return (
              <div
                key={q.id}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleOpen(q.id)}
                  className="w-full text-left px-4 py-3 flex items-start gap-3"
                >
                  <span className={`mt-0.5 text-sm font-bold shrink-0 ${isCorrect ? 'text-green-500' : 'text-red-400'}`}>
                    {isCorrect ? '✓' : '✗'}
                  </span>
                  <span className="text-sm text-gray-800 flex-1 leading-snug">{i + 1}. {q.questionText}</span>
                  <span className="text-gray-300 shrink-0">{isOpen ? '▲' : '▼'}</span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-sm text-gray-600 border-t border-gray-50 pt-3 space-y-1">
                    <p className="text-gray-500 leading-relaxed"><span className="font-semibold text-gray-700">解説：</span>{q.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="flex gap-3">
          <Link
            href="/"
            className="flex-1 text-center py-3 border-2 border-gray-200 hover:border-gray-400 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
          >
            章選択に戻る
          </Link>
          <Link
            href={`/quiz/${result.chapterId === 0 ? 'all' : result.chapterId}`}
            className="flex-1 text-center py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors text-sm"
          >
            もう一度挑戦
          </Link>
        </div>
      </div>
    </main>
  )
}
