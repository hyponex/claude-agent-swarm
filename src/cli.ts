#!/usr/bin/env bun
import { writeFileSync } from 'fs'
import { loadConfig, generateDefaultConfig } from './config'
import { Swarm } from './swarm'

const args = process.argv.slice(2)
const command = args[0]

async function main() {
  switch (command) {
    case 'init':
      init()
      break
    case 'start':
      await start()
      break
    case 'status':
      await status()
      break
    default:
      printHelp()
  }
}

function init() {
  const config = generateDefaultConfig()
  writeFileSync('swarm.config.yaml', config)
  console.log('Created swarm.config.yaml')
  console.log('Edit the config and run `swarm start` to begin.')
}

async function start() {
  const workers = parseInt(getArg('--workers', '3'))
  const auditors = parseInt(getArg('--auditors', '2'))

  const config = loadConfig()
  const swarm = new Swarm(config)

  // Handle shutdown
  process.on('SIGINT', async () => {
    await swarm.stop()
    process.exit(0)
  })

  await swarm.start({ workers, auditors })
}

async function status() {
  // TODO: Show current swarm status
  console.log('Status: Not implemented yet')
}

function printHelp() {
  console.log(`
Claude Agent Swarm

Usage:
  swarm init                    Create default config file
  swarm start [options]         Start the agent swarm
  swarm status                  Show swarm status

Options:
  --workers <n>    Number of workers (default: 3)
  --auditors <n>   Number of auditors (default: 2)
  --config <path>  Path to config file
`)
}

function getArg(name: string, defaultValue: string): string {
  const index = args.indexOf(name)
  if (index !== -1 && args[index + 1]) {
    return args[index + 1]
  }
  return defaultValue
}

main().catch(console.error)
