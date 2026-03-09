'use client'

import { useState } from 'react'
import { TABLE_SCHEMAS, TABLE_SAMPLE_DATA, type ColumnInfo } from '@/lib/practiceDb'

interface Props {
  tableName: string
}

export default function TableSchema({ tableName }: Props) {
  const [showSample, setShowSample] = useState(false)

  const columns: ColumnInfo[] = TABLE_SCHEMAS[tableName] ?? []
  const sample = TABLE_SAMPLE_DATA[tableName]

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden text-sm">
      <div className="flex items-center justify-between bg-gray-100 px-3 py-2">
        <span className="font-mono font-semibold text-gray-700">{tableName}</span>
        <button
          onClick={() => setShowSample((v) => !v)}
          className="text-xs text-blue-600 hover:text-blue-800 underline"
        >
          {showSample ? 'サンプルを隠す' : 'サンプルを見る'}
        </button>
      </div>

      {/* カラム一覧 */}
      <div className="px-3 py-2 bg-white">
        <div className="flex flex-wrap gap-2">
          {columns.map((col) => (
            <span key={col.name} className="inline-flex items-center gap-1">
              <span className="font-mono text-gray-800">{col.name}</span>
              <span className="text-gray-400 text-xs">({col.type})</span>
            </span>
          ))}
        </div>
      </div>

      {/* サンプルデータ */}
      {showSample && sample && (
        <div className="overflow-x-auto border-t border-gray-200">
          <table className="min-w-full text-xs">
            <thead className="bg-gray-50">
              <tr>
                {sample.columns.map((col) => (
                  <th key={col} className="px-3 py-1.5 text-left font-semibold text-gray-600 font-mono whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {sample.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-3 py-1.5 text-gray-700 font-mono whitespace-nowrap">
                      {cell === null ? <span className="text-gray-400 italic">NULL</span> : String(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
