'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getDailyQuestions, loadDailyRecord, saveDailyCompletion, isTodayCompleted, todayStr, DailyRecord } from '@/lib/daily'
import { Question, AnswerRecord } from '@/lib/types'
import QuizCard from '@/components/QuizCard'
import ExplanationPanel from '@/components/ExplanationPanel'
import Link from 'next/link'

export default function DailyPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [record, setRecord] = useState<DailyRecord>({ lastPlayedDate: '', streak: 0, completedDates: [] })
  const [alreadyDone, setAlreadyDone] = useState(false)
  const [questions, setQuestions] = useState<Question[]>([])

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [isAnswered, setIsAnswered] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [finished, setFinished] = useState(false)
  const [finalRecord, setFinalRecord] = useState<DailyRecord | null>(null)

  useEffect(() => {
    const r = loadDailyRecord()
    setRecord(r)
    setAlreadyDone(isTodayCompleted())
    setQuestions(getDailyQuestions(5))
    setMounted(true)
  }, [])

  if (!mounted) return null

  const question = questions[currentIndex]
  const total = questions.length
  const isLast = currentIndex === total - 1

  function judgeAnswer(q: Question, answerId: string): boolean {
    if (q.format === 'true-false') return answerId === String(q.correctBool)
    return answerId === q.correctAnswerId
  }

  function handleAnswer(answerId: string) {
    if (isAnswered) return
    const isCorrect = judgeAnswer(question, answerId)
    setAnswers((prev) => [...prev, { questionId: question.id, isCorrect, userAnswer: answerId }])
    setSelectedId(answerId)
    setIsAnswered(true)
  }

  function handleNext() {
    if (isLast) {
      const updated = saveDailyCompletion()
      setFinalRecord(updated)
      setFinished(true)
    } else {
      setCurrentIndex((i) => i + 1)
      setIsAnswered(false)
      setSelectedId(null)
    }
  }

  // 完了後の結果画面
  if (finished && finalRecord) {
    const correct = answers.filter((a) => a.isCorrect).length
    const pct = Math.round((correct / total) * 100)
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="text-5xl mb-3">
              {finalRecord.streak >= 7 ? '🔥' : finalRecord.streak >= 3 ? '⚡' : '✨'}
            </div>
            <p className="text-sm text-gray-400 mb-1">今日の5問 完了！</p>
            <p className="text-5xl font-black text-gray-900 mb-1">
              {correct}<span className="text-xl text-gray-400"> / {total}</span>
            </p>
            <p className="text-base text-gray-500 mb-4">{pct}%</p>

            <div className="bg-orange-50 border border-orange-200 rounded-2xl py-4 px-6 mb-2">
              <p className="text-xs text-orange-400 mb-1">連続記録</p>
              <p className="text-4xl font-black text-orange-500">
                {finalRecord.streak}
                <span className="text-lg font-semibold text-orange-400"> 日</span>
              </p>
              {finalRecord.streak >= 3 && (
                <p className="text-xs text-orange-400 mt-1">
                  {finalRecord.streak >= 30 ? '伝説！続けてます！' :
                   finalRecord.streak >= 14 ? '2週間突破！素晴らしい！' :
                   finalRecord.streak >= 7  ? '1週間突破！' : 'いい調子！'}
                </p>
              )}
            </div>
          </div>

          {/* 問題ごとの正誤 */}
          <div className="space-y-2">
            {questions.map((q, i) => {
              const a = answers.find((x) => x.questionId === q.id)
              return (
                <div key={q.id} className="bg-white rounded-xl border border-gray-100 px-4 py-3 flex items-start gap-3 shadow-sm">
                  <span className={`mt-0.5 text-sm font-bold shrink-0 ${a?.isCorrect ? 'text-green-500' : 'text-red-400'}`}>
                    {a?.isCorrect ? '✓' : '✗'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 leading-snug">{i + 1}. {q.questionText}</p>
                    {!a?.isCorrect && (
                      <p className="text-xs text-gray-500 mt-1 leading-snug">{q.explanation}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <Link
            href="/"
            className="block text-center py-3 border-2 border-gray-200 hover:border-gray-400 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
          >
            トップに戻る
          </Link>
        </div>
      </main>
    )
  }

  // 今日分を既に完了済みの場合
  if (alreadyDone) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="text-5xl mb-4">
              {record.streak >= 7 ? '🔥' : '✅'}
            </div>
            <p className="text-lg font-bold text-gray-900 mb-1">今日はもう完了！</p>
            <p className="text-sm text-gray-500 mb-6">明日また来てね。次の5問は明日更新されます。</p>

            <div className="bg-orange-50 border border-orange-200 rounded-2xl py-4 px-6 mb-6">
              <p className="text-xs text-orange-400 mb-1">連続記録</p>
              <p className="text-4xl font-black text-orange-500">
                {record.streak}
                <span className="text-lg font-semibold text-orange-400"> 日</span>
              </p>
            </div>

            <CalendarView completedDates={record.completedDates} />
          </div>

          <Link
            href="/"
            className="block text-center py-3 border-2 border-gray-200 hover:border-gray-400 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
          >
            章ごとのクイズに挑戦する
          </Link>
        </div>
      </main>
    )
  }

  // クイズ進行中
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm text-gray-400 hover:text-gray-600">← トップ</Link>
          <div className="flex items-center gap-2">
            <span className="text-orange-500 font-bold text-sm">
              {record.streak > 0 ? `🔥 ${record.streak}日連続` : '今日から始めよう'}
            </span>
          </div>
        </div>

        {/* 進捗ドット */}
        <div className="flex justify-center gap-2">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i < currentIndex ? 'bg-blue-500' :
                i === currentIndex ? 'bg-blue-300 scale-125' :
                'bg-gray-200'
              }`}
            />
          ))}
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-400">{todayStr()} の5問 — {currentIndex + 1} / {total}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <QuizCard
            question={question}
            selectedId={selectedId}
            isAnswered={isAnswered}
            onAnswer={handleAnswer}
          />
          {isAnswered && (
            <ExplanationPanel
              isCorrect={answers[answers.length - 1]?.isCorrect ?? false}
              explanation={question.explanation}
              onNext={handleNext}
              isLast={isLast}
            />
          )}
        </div>
      </div>
    </main>
  )
}

// 直近30日のカレンダー表示
function CalendarView({ completedDates }: { completedDates: string[] }) {
  const days: { dateStr: string; done: boolean }[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000)
    const str = d.toLocaleDateString('sv-SE')
    days.push({ dateStr: str, done: completedDates.includes(str) })
  }

  return (
    <div>
      <p className="text-xs text-gray-400 mb-2">直近30日の記録</p>
      <div className="grid grid-cols-10 gap-1 justify-center">
        {days.map(({ dateStr, done }) => (
          <div
            key={dateStr}
            title={dateStr}
            className={`w-6 h-6 rounded-md ${done ? 'bg-orange-400' : 'bg-gray-100'}`}
          />
        ))}
      </div>
    </div>
  )
}
