import { z } from 'zod'

export const durationSchema = z.number().int().min(10).max(3600)
export const settingsSchema = z.object({
  task: z.string().trim().min(1, 'Введите описание задачи').max(200),
  duration: durationSchema,
})
export type RoundSettings = z.infer<typeof settingsSchema>
