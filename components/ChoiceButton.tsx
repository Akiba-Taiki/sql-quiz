'use client'

import { Choice } from '@/lib/types'

type State = 'default' | 'correct' | 'incorrect' | 'reveal' | 'disabled'

interface Props {
  choice: Choice
  state: State
  onClick: () => void
}

export default function ChoiceButton({ choice, state, onClick }: Props) {
  const baseClass =
    'w-full text-left px-4 py-3 rounded-xl border-2 font-medium transition-all duration-200 text-sm'

  const stateClass: Record<State, string> = {
    default: 'border-gray-200 bg-white text-gray-800 hover:border-blue-400 hover:bg-blue-50 cursor-pointer',
    correct: 'border-green-500 bg-green-100 text-green-800 cursor-default',
    incorrect: 'border-red-400 bg-red-100 text-red-800 cursor-default',
    reveal: 'border-green-400 bg-green-50 text-green-700 cursor-default',
    disabled: 'border-gray-100 bg-gray-50 text-gray-400 cursor-default',
  }

  const icon: Record<State, string> = {
    default: '',
    correct: '✓ ',
    incorrect: '✗ ',
    reveal: '✓ ',
    disabled: '',
  }

  return (
    <button
      className={`${baseClass} ${stateClass[state]}`}
      onClick={state === 'default' ? onClick : undefined}
      disabled={state !== 'default'}
    >
      <span className="font-bold mr-2 uppercase">{choice.id}.</span>
      {icon[state]}
      {choice.text}
    </button>
  )
}
