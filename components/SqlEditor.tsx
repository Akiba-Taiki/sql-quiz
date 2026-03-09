'use client'

import { useState, useCallback } from 'react'
// @ts-ignore
import type { Database } from 'sql.js'
import { runQuery, type QueryResult } from '@/lib/practiceDb'

interface Props {
  db: Database | null
  modelAnswer: string
}

export default function SqlEditor({ db, modelAnswer }: Props) {
  const [sql, setSql] = useState('')
  const [result, setResult] = useState<QueryResult | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)

  const handleRun = useCallback(() => {
    if (!db) {
      setResult({ error: 'DBが初期化中です。少し待ってから再度お試しください。' })
      return
    }
    if (!sql.trim()) {
      setResult({ error: 'SQLを入力してください。' })
      return
    }
    const res = runQuery(db, sql)
    setResult(res)
  }, [db, sql])

  const handleFillAnswer = () => {
    setSql(modelAnswer)
  }

  const handleReset = () => {
    setSql('')
    setResult(null)
    setShowAnswer(false)
  }

  return (
    <div className="space-y-3">
      {/* テキストエリア */}
      <textarea
        value={sql}
        onChange={(e) => setSql(e.target.value)}
        rows={5}
        placeholder="ここにSQLを入力してください..."
        className="w-full font-mono text-sm border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-y bg-gray-50"
        spellCheck={false}
      />

      {/* ボタン群 */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleRun}
          disabled={!db}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
        >
          実行する
        </button>
        <button
          onClick={() => setShowAnswer((v) => !v)}
          className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
        >
          {showAnswer ? '模範解答を隠す' : '模範解答を見る'}
        </button>
        <button
          onClick={handleFillAnswer}
          className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
        >
          模範解答を入力する
        </button>
        <button
          onClick={handleReset}
          className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-500 px-4 py-2 rounded-lg text-sm transition-colors"
        >
          リセット
        </button>
      </div>

      {/* 模範解答 */}
      {showAnswer && (
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">模範解答</p>
          <pre className="text-green-300 font-mono text-sm whitespace-pre-wrap">{modelAnswer}</pre>
        </div>
      )}

      {/* 実行結果 */}
      {result && (
        <div>
          {'error' in result ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-red-600 mb-1">エラー</p>
              <p className="text-red-700 font-mono text-sm whitespace-pre-wrap">{result.error}</p>
            </div>
          ) : result.columns.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-500">
              結果が0件でした。
            </div>
          ) : (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-green-50 px-3 py-1.5 text-xs text-green-700 font-semibold border-b border-green-100">
                {result.rows.length}件 取得
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      {result.columns.map((col) => (
                        <th key={col} className="px-3 py-2 text-left font-semibold text-gray-600 font-mono whitespace-nowrap border-b border-gray-200">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {result.rows.map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        {row.map((cell, j) => (
                          <td key={j} className="px-3 py-2 text-gray-700 font-mono whitespace-nowrap">
                            {cell === null
                              ? <span className="text-gray-400 italic">NULL</span>
                              : String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
