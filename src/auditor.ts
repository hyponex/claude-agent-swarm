import type { SwarmConfig, Issue } from './types'

export class Auditor {
  private id: string
  private config: SwarmConfig
  private currentIssue: Issue | null = null

  constructor(id: string, config: SwarmConfig) {
    this.id = id
    this.config = config
  }

  async start(): Promise<void> {
    console.log(`[Auditor ${this.id}] Starting...`)
    // TODO: Implement auditor loop
  }

  async stop(): Promise<void> {
    console.log(`[Auditor ${this.id}] Stopping...`)
    // TODO: Cleanup
  }

  private async pickupAudit(): Promise<Issue | null> {
    // TODO: Query GitHub for unassigned AUDIT issues
    return null
  }

  private async reviewTask(issue: Issue): Promise<'pass' | 'fail'> {
    // TODO: Run Claude Code with auditor prompt
    return 'fail'
  }
}
