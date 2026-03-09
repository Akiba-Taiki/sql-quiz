interface Props {
  isCorrect: boolean
  explanation: string
  onNext: () => void
  isLast: boolean
}

export default function ExplanationPanel({ isCorrect, explanation, onNext, isLast }: Props) {
  return (
    <div className="mt-4 space-y-3 animate-in fade-in duration-300">
      <div
        className={`px-4 py-3 rounded-xl border-l-4 font-semibold text-sm ${
          isCorrect
            ? 'bg-green-50 border-green-500 text-green-800'
            : 'bg-red-50 border-red-500 text-red-800'
        }`}
      >
        {isCorrect ? '✓ 正解です！' : '✗ 不正解です'}
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 leading-relaxed">
        <span className="font-semibold text-gray-900">解説：</span>
        {explanation}
      </div>

      <button
        onClick={onNext}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200"
      >
        {isLast ? '結果を見る →' : '次の問題へ →'}
      </button>
    </div>
  )
}
