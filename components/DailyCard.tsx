'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { loadDailyRecord, isTodayCompleted, DailyRecord } from '@/lib/daily'

export default function DailyCard() {
  const [record, setRecord] = useState<DailyRecord | null>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    setRecord(loadDailyRecord())
    setDone(isTodayCompleted())
  }, [])

  if (!record) return null // SSR時はスケルトン非表示

  return (
    <Link
      href="/daily"
      className={`block rounded-2xl px-6 py-5 transition-all duration-200 shadow-md hover:shadow-lg border-2 ${
        done
          ? 'bg-gray-50 border-gray-200 hover:border-gray-300'
          : 'bg-orange-500 border-orange-500 hover:bg-orange-600 hover:border-orange-600'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-2xl">{done ? '✅' : '🔥'}</span>
          <div>
            <div className={`font-bold text-base ${done ? 'text-gray-700' : 'text-white'}`}>
              {done ? '今日の5問 完了！' : '今日の5問に挑戦'}
            </div>
            <div className={`text-xs mt-0.5 ${done ? 'text-gray-400' : 'text-orange-100'}`}>
              {done ? '明日また来てね' : '毎日更新・連続記録に挑戦'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {record.streak > 0 && (
            <div className={`text-right ${done ? 'text-gray-600' : 'text-white'}`}>
              <div className="text-2xl font-black leading-none">{record.streak}</div>
              <div className={`text-xs ${done ? 'text-gray-400' : 'text-orange-100'}`}>日連続</div>
            </div>
          )}
          <span className={`text-lg ${done ? 'text-gray-300' : 'text-orange-200'}`}>›</span>
        </div>
      </div>
    </Link>
  )
}
