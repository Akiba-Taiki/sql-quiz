import { Question } from './types'
import { allQuestions } from './questions'

export interface DailyRecord {
  lastPlayedDate: string   // 'YYYY-MM-DD'
  streak: number
  completedDates: string[] // 過去に完了した日付一覧
}

const STORAGE_KEY = 'sql_quiz_daily'

// 日付文字列を 'YYYY-MM-DD' 形式で返す
export function toDateStr(date: Date): string {
  return date.toLocaleDateString('sv-SE') // スウェーデン語ロケールがISO形式
}

export function todayStr(): string {
  return toDateStr(new Date())
}

// 日付文字列を数値シードに変換（簡易ハッシュ）
function dateToSeed(dateStr: string): number {
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0
  }
  return hash
}

// シードベースの疑似乱数（0〜1）
function seededRand(seed: number, index: number): number {
  const x = Math.sin(seed + index) * 10000
  return x - Math.floor(x)
}

// Fisher-Yatesシャッフル（シードベース）
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(seededRand(seed, i) * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// 今日の5問を返す（日付が変わると自動的に別の5問になる）
export function getDailyQuestions(count = 5): Question[] {
  const all: Question[] = Object.values(allQuestions).flat()
  const seed = dateToSeed(todayStr())
  const shuffled = seededShuffle(all, seed)
  return shuffled.slice(0, count)
}

// localStorageからstreakデータを読む
export function loadDailyRecord(): DailyRecord {
  if (typeof window === 'undefined') return { lastPlayedDate: '', streak: 0, completedDates: [] }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { lastPlayedDate: '', streak: 0, completedDates: [] }
    return JSON.parse(raw) as DailyRecord
  } catch {
    return { lastPlayedDate: '', streak: 0, completedDates: [] }
  }
}

// 今日の分をクリアして記録保存
export function saveDailyCompletion(): DailyRecord {
  const record = loadDailyRecord()
  const today = todayStr()

  if (record.completedDates.includes(today)) return record // 二重保存防止

  const yesterday = toDateStr(new Date(Date.now() - 86400000))
  const newStreak = record.lastPlayedDate === yesterday ? record.streak + 1 : 1

  const updated: DailyRecord = {
    lastPlayedDate: today,
    streak: newStreak,
    completedDates: [...record.completedDates, today],
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}

// 今日すでに完了しているか
export function isTodayCompleted(): boolean {
  return loadDailyRecord().completedDates.includes(todayStr())
}
