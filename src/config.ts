import { readFileSync, existsSync } from 'fs'
import { parse as parseYaml } from 'yaml'
import { SwarmConfigSchema, type SwarmConfig } from './types'

const CONFIG_FILES = ['swarm.config.yaml', 'swarm.config.yml', 'swarm.yaml']

export function loadConfig(path?: string): SwarmConfig {
  const configPath = path ?? findConfigFile()

  if (!configPath) {
    throw new Error('Config file not found. Run `swarm init` to create one.')
  }

  const content = readFileSync(configPath, 'utf-8')
  const raw = parseYaml(content)

  return SwarmConfigSchema.parse(raw)
}

function findConfigFile(): string | null {
  for (const file of CONFIG_FILES) {
    if (existsSync(file)) {
      return file
    }
  }
  return null
}

export function generateDefaultConfig(): string {
  return `# Claude Agent Swarm Configuration
repo: owner/repo
branch: develop

labels:
  todo: "status:todo"
  doing: "status:doing"
  audit: "status:audit"
  done: "status:done"
  blocked: "blocked"
  rework: "status:rework"

worker:
  prompt: ./prompts/worker.md
  timeout: 30m
  interval: 30

auditor:
  prompt: ./prompts/auditor.md
  timeout: 15m
  interval: 30

lockDir: .locks
`
}
