export type QuizFormat = 'multiple-choice' | 'fill-in' | 'true-false'

export interface Choice {
  id: string
  text: string
}

export interface Question {
  id: string
  chapterId: number
  format: QuizFormat
  questionText: string
  codeBlock?: string
  choices?: Choice[]
  correctAnswerId?: string
  correctBool?: boolean
  explanation: string
}

export interface Chapter {
  id: number
  title: string
  subtitle: string
  color: string
  bgColor: string
  borderColor: string
  textColor: string
}

export interface AnswerRecord {
  questionId: string
  isCorrect: boolean
  userAnswer: string
}

export interface QuizResult {
  chapterId: number
  chapterTitle: string
  answers: AnswerRecord[]
  questions: Question[]
}
