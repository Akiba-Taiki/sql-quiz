'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
// @ts-ignore
import type { Database } from 'sql.js'
import { initDb } from '@/lib/practiceDb'
import { practiceQuestions, type PracticeQuestion } from '@/lib/questions/practice'
import TableSchema from '@/components/TableSchema'
import SqlEditor from '@/components/SqlEditor'

const levelLabel: Record<PracticeQuestion['level'], string> = {
  easy:   'Easy',
  medium: 'Medium',
  hard:   'Hard',
}

const levelBadge: Record<PracticeQuestion['level'], string> = {
  easy:   'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  hard:   'bg-red-100 text-red-700',
}

const levelBorder: Record<PracticeQuestion['level'], string> = {
  easy:   'border-l-green-400',
  medium: 'border-l-yellow-400',
  hard:   'border-l-red-400',
}

export default function PracticePage() {
  const [db, setDb] = useState<Database | null>(null)
  const [dbError, setDbError] = useState<string | null>(null)
  const [selected, setSelected] = useState<PracticeQuestion>(practiceQuestions[0])

  useEffect(() => {
    initDb()
      .then((instance) => setDb(instance))
      .catch((e) => setDbError(String(e)))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <Link href="/" className="text-gray-400 hover:text-gray-600 text-sm">
          ← トップ
        </Link>
        <span className="text-gray-300">|</span>
        <h1 className="font-bold text-gray-900">SQL 実記述練習</h1>
        {db ? (
          <span className="text-xs text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">DB 準備完了</span>
        ) : dbError ? (
          <span className="text-xs text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">DB エラー</span>
        ) : (
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">DB 初期化中...</span>
        )}
      </header>

      {dbError && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-2 text-sm text-red-700">
          DB初期化エラー: {dbError}
        </div>
      )}

      <div className="flex flex-col md:flex-row max-w-6xl mx-auto">
        {/* サイドバー */}
        <aside className="md:w-64 md:min-h-screen bg-white border-b md:border-b-0 md:border-r border-gray-200 p-3 flex-shrink-0">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-2 mb-2">問題一覧</p>
          <ul className="space-y-1">
            {practiceQuestions.map((q) => (
              <li key={q.id}>
                <button
                  onClick={() => setSelected(q)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    selected.id === q.id
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate">{q.id}. {q.title}</span>
                    <span className={`flex-shrink-0 text-xs font-semibold px-1.5 py-0.5 rounded-full ${levelBadge[q.level]}`}>
                      {levelLabel[q.level]}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* メインエリア */}
        <main className="flex-1 p-4 md:p-6 space-y-6 min-w-0">
          {/* 問題ヘッダー */}
          <div className={`bg-white border border-gray-200 border-l-4 ${levelBorder[selected.level]} rounded-lg p-4`}>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${levelBadge[selected.level]}`}>
                {levelLabel[selected.level]}
              </span>
              <span className="text-xs text-gray-400">{selected.id}</span>
            </div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">{selected.title}</h2>
            <p className="text-gray-700 text-sm leading-relaxed">{selected.questionText}</p>
            {selected.hint && (
              <p className="mt-2 text-xs text-gray-500">
                <span className="font-semibold">ヒント：</span>{selected.hint}
              </p>
            )}
          </div>

          {/* 使用テーブル */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">使用テーブル</p>
            <div className="space-y-2">
              {selected.tables.map((t) => (
                <TableSchema key={t} tableName={t} />
              ))}
            </div>
          </div>

          {/* SQLエディタ */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">SQL を書いて実行</p>
            <SqlEditor key={selected.id} db={db} modelAnswer={selected.modelAnswer} />
          </div>

          {/* 解説 */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
            <p className="font-semibold mb-1">解説</p>
            <p>{selected.explanation}</p>
          </div>
        </main>
      </div>
    </div>
  )
}
