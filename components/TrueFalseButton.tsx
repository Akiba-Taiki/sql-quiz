'use client'

interface Props {
  value: boolean
  state: 'default' | 'correct' | 'incorrect' | 'reveal' | 'disabled'
  onClick: () => void
}

export default function TrueFalseButton({ value, state, onClick }: Props) {
  const label = value ? '○' : '×'

  const baseClass =
    'flex-1 py-6 text-4xl font-bold rounded-2xl border-2 transition-all duration-200 cursor-pointer'

  let cls = ''
  if (state === 'default') {
    cls = value
      ? 'border-blue-300 bg-white text-blue-500 hover:bg-blue-50 hover:border-blue-500'
      : 'border-red-300 bg-white text-red-400 hover:bg-red-50 hover:border-red-500'
  } else if (state === 'correct') {
    cls = 'border-green-500 bg-green-100 text-green-700 cursor-default'
  } else if (state === 'incorrect') {
    cls = 'border-red-400 bg-red-100 text-red-600 cursor-default'
  } else if (state === 'reveal') {
    cls = 'border-green-400 bg-green-50 text-green-600 cursor-default'
  } else {
    cls = 'border-gray-100 bg-gray-50 text-gray-300 cursor-default'
  }

  return (
    <button
      className={`${baseClass} ${cls}`}
      onClick={state === 'default' ? onClick : undefined}
      disabled={state !== 'default'}
    >
      {label}
    </button>
  )
}
