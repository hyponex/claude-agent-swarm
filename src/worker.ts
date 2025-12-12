import type { SwarmConfig, Issue } from './types'

export class Worker {
  private id: string
  private config: SwarmConfig
  private currentIssue: Issue | null = null

  constructor(id: string, config: SwarmConfig) {
    this.id = id
    this.config = config
  }

  async start(): Promise<void> {
    console.log(`[Worker ${this.id}] Starting...`)
    // TODO: Implement worker loop
  }

  async stop(): Promise<void> {
    console.log(`[Worker ${this.id}] Stopping...`)
    // TODO: Cleanup
  }

  private async pickupTask(): Promise<Issue | null> {
    // TODO: Query GitHub for available TODO/REWORK issues
    return null
  }

  private async executeTask(issue: Issue): Promise<boolean> {
    // TODO: Run Claude Code with worker prompt
    return false
  }
}
