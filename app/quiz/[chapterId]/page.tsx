'use client'

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getQuestions, getChapter, chapters, allQuestions } from '@/lib/questions'
import { AnswerRecord, Question } from '@/lib/types'
import QuizCard from '@/components/QuizCard'
import ExplanationPanel from '@/components/ExplanationPanel'
import ProgressBar from '@/components/ProgressBar'
import Link from 'next/link'

interface Props {
  params: Promise<{ chapterId: string }>
}

export default function QuizPage({ params }: Props) {
  const { chapterId } = use(params)
  const router = useRouter()

  const isAll = chapterId === 'all'
  const questions: Question[] = isAll
    ? Object.values(allQuestions).flat()
    : getQuestions(Number(chapterId))

  const chapter = isAll ? null : getChapter(Number(chapterId))

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [isAnswered, setIsAnswered] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  if (questions.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">問題が見つかりません</p>
          <Link href="/" className="text-blue-600 hover:underline">トップへ戻る</Link>
        </div>
      </main>
    )
  }

  const question = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1

  function judgeAnswer(question: Question, answerId: string): boolean {
    if (question.format === 'true-false') {
      return answerId === String(question.correctBool)
    }
    return answerId === question.correctAnswerId
  }

  function handleAnswer(answerId: string) {
    if (isAnswered) return
    const isCorrect = judgeAnswer(question, answerId)
    setAnswers((prev) => [
      ...prev,
      { questionId: question.id, isCorrect, userAnswer: answerId },
    ])
    setSelectedId(answerId)
    setIsAnswered(true)
  }

  function handleNext() {
    if (isLast) {
      const result = {
        chapterId: isAll ? 0 : Number(chapterId),
        chapterTitle: isAll ? '全章' : (chapter?.subtitle ?? ''),
        answers: [...answers],
        questions,
      }
      sessionStorage.setItem('quizResult', JSON.stringify(result))
      router.push('/result')
    } else {
      setCurrentIndex((prev) => prev + 1)
      setIsAnswered(false)
      setSelectedId(null)
    }
  }

  const chapterLabel = isAll ? '全章' : `${chapter?.title} ${chapter?.subtitle}`

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm text-gray-400 hover:text-gray-600">← 章選択</Link>
          <span className="text-sm font-medium text-gray-600">{chapterLabel}</span>
        </div>

        <ProgressBar current={currentIndex + 1} total={questions.length} />

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="text-xs text-gray-400 mb-4">Q{currentIndex + 1}</div>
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
