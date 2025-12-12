import { z } from 'zod'

export const LabelsConfigSchema = z.object({
  todo: z.string().default('status:todo'),
  doing: z.string().default('status:doing'),
  audit: z.string().default('status:audit'),
  done: z.string().default('status:done'),
  blocked: z.string().default('blocked'),
  rework: z.string().default('status:rework'),
})

export const WorkerConfigSchema = z.object({
  prompt: z.string().default('./prompts/worker.md'),
  timeout: z.string().default('30m'),
  interval: z.number().default(30),
})

export const AuditorConfigSchema = z.object({
  prompt: z.string().default('./prompts/auditor.md'),
  timeout: z.string().default('15m'),
  interval: z.number().default(30),
})

export const SwarmConfigSchema = z.object({
  repo: z.string(),
  branch: z.string().default('main'),
  labels: LabelsConfigSchema.default({}),
  worker: WorkerConfigSchema.default({}),
  auditor: AuditorConfigSchema.default({}),
  lockDir: z.string().default('.locks'),
})

export type LabelsConfig = z.infer<typeof LabelsConfigSchema>
export type WorkerConfig = z.infer<typeof WorkerConfigSchema>
export type AuditorConfig = z.infer<typeof AuditorConfigSchema>
export type SwarmConfig = z.infer<typeof SwarmConfigSchema>

export interface Issue {
  number: number
  title: string
  labels: string[]
  assignees: string[]
}

export type AgentStatus = 'idle' | 'working' | 'error'
