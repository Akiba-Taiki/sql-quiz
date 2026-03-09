'use client'

import { Question } from '@/lib/types'
import ChoiceButton from './ChoiceButton'
import TrueFalseButton from './TrueFalseButton'

interface Props {
  question: Question
  selectedId: string | null
  isAnswered: boolean
  onAnswer: (answerId: string) => void
}

export default function QuizCard({ question, selectedId, isAnswered, onAnswer }: Props) {
  const formatLabel: Record<string, string> = {
    'multiple-choice': '4択',
    'fill-in': '穴埋め',
    'true-false': '○×',
  }

  function getChoiceState(choiceId: string) {
    if (!isAnswered) return 'default'
    const isCorrect = choiceId === question.correctAnswerId
    if (choiceId === selectedId) {
      return isCorrect ? 'correct' : 'incorrect'
    }
    if (isCorrect) return 'reveal'
    return 'disabled'
  }

  function getTrueFalseState(value: boolean) {
    if (!isAnswered) return 'default'
    const isCorrect = value === question.correctBool
    const isSelected = selectedId === String(value)
    if (isSelected) return isCorrect ? 'correct' : 'incorrect'
    if (isCorrect) return 'reveal'
    return 'disabled'
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-600">
          {formatLabel[question.format]}
        </span>
      </div>

      <p className="text-gray-900 font-medium leading-relaxed text-base">
        {question.questionText}
      </p>

      {question.codeBlock && (
        <pre className="bg-gray-900 text-green-400 font-mono rounded-xl p-4 text-sm overflow-x-auto whitespace-pre-wrap">
          <code>{question.codeBlock}</code>
        </pre>
      )}

      {question.format === 'true-false' ? (
        <div className="flex gap-4">
          <TrueFalseButton
            value={true}
            state={getTrueFalseState(true)}
            onClick={() => onAnswer('true')}
          />
          <TrueFalseButton
            value={false}
            state={getTrueFalseState(false)}
            onClick={() => onAnswer('false')}
          />
        </div>
      ) : (
        <div className="space-y-2">
          {question.choices?.map((choice) => (
            <ChoiceButton
              key={choice.id}
              choice={choice}
              state={getChoiceState(choice.id)}
              onClick={() => onAnswer(choice.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
