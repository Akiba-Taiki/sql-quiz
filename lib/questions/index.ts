import { Chapter, Question } from '../types'
import chapter1Questions from './chapter1'
import chapter2Questions from './chapter2'
import chapter3Questions from './chapter3'
import chapter4Questions from './chapter4'
import chapter5Questions from './chapter5'

export const chapters: Chapter[] = [
  {
    id: 1,
    title: '第1章',
    subtitle: 'SQLの概要',
    color: 'blue',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-400',
    textColor: 'text-blue-700',
  },
  {
    id: 2,
    title: '第2章',
    subtitle: 'SELECT文（基礎）',
    color: 'green',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-400',
    textColor: 'text-green-700',
  },
  {
    id: 3,
    title: '第3章',
    subtitle: 'SELECT文（応用）',
    color: 'purple',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-400',
    textColor: 'text-purple-700',
  },
  {
    id: 4,
    title: '第4章',
    subtitle: 'データ変更・トランザクション',
    color: 'orange',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-400',
    textColor: 'text-orange-700',
  },
  {
    id: 5,
    title: '第5章',
    subtitle: 'データベース定義',
    color: 'red',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-400',
    textColor: 'text-red-700',
  },
]

export const allQuestions: Record<number, Question[]> = {
  1: chapter1Questions,
  2: chapter2Questions,
  3: chapter3Questions,
  4: chapter4Questions,
  5: chapter5Questions,
}

export function getQuestions(chapterId: number): Question[] {
  return allQuestions[chapterId] ?? []
}

export function getChapter(chapterId: number): Chapter | undefined {
  return chapters.find((c) => c.id === chapterId)
}
