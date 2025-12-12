import { Worker } from './worker'
import { Auditor } from './auditor'
import type { SwarmConfig } from './types'

export interface SwarmOptions {
  workers: number
  auditors: number
}

export class Swarm {
  private config: SwarmConfig
  private workers: Worker[] = []
  private auditors: Auditor[] = []

  constructor(config: SwarmConfig) {
    this.config = config
  }

  async start(options: SwarmOptions): Promise<void> {
    console.log(`Starting swarm with ${options.workers} workers and ${options.auditors} auditors...`)

    // Create workers
    for (let i = 1; i <= options.workers; i++) {
      const worker = new Worker(`worker-${i}`, this.config)
      this.workers.push(worker)
    }

    // Create auditors
    for (let i = 1; i <= options.auditors; i++) {
      const auditor = new Auditor(`auditor-${i}`, this.config)
      this.auditors.push(auditor)
    }

    // Start all agents
    await Promise.all([
      ...this.workers.map(w => w.start()),
      ...this.auditors.map(a => a.start()),
    ])
  }

  async stop(): Promise<void> {
    console.log('Stopping swarm...')
    await Promise.all([
      ...this.workers.map(w => w.stop()),
      ...this.auditors.map(a => a.stop()),
    ])
  }
}
