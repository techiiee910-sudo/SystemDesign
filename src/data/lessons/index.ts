import { DAY_01_LESSON } from './day01'
import { DAYS_02_TO_10 } from './days02to10'
import { DAYS_11_TO_20 } from './days11to20'
import { DAYS_21_TO_30 } from './days21to30'
import type { LessonData } from '../../types/lesson'

export const ALL_LESSONS: LessonData[] = [
  DAY_01_LESSON,
  ...DAYS_02_TO_10,
  ...DAYS_11_TO_20,
  ...DAYS_21_TO_30,
].sort((a, b) => a.day - b.day)

export const LESSON_MAP: Record<string, LessonData> = Object.fromEntries(
  ALL_LESSONS.map((l) => [l.id, l])
)

export function getLessonById(id: string): LessonData {
  return LESSON_MAP[id] ?? DAY_01_LESSON
}
