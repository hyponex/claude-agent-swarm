# Claude Agent Swarm

Autonomous AI agent orchestration using Claude Code and GitHub Issues.

## Overview

Run multiple AI agents (Workers + Auditors) that autonomously:
- Pick up tasks from GitHub Issues
- Execute work using Claude Code
- Submit for review and merge changes
- Handle failures and retries

```
┌─────────────────────────────────────────────────────────────┐
│                    GitHub Issues                             │
│  [TODO] → [DOING] → [AUDIT] → [DONE]                        │
└─────────────────────────────────────────────────────────────┘
      ↑         ↓         ↓         ↑
┌─────┴─────────┴─────────┴─────────┴─────┐
│              Agent Swarm                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  │
│  │ Worker  │  │ Worker  │  │ Auditor │  │
│  │   #1    │  │   #2    │  │   #1    │  │
│  └─────────┘  └─────────┘  └─────────┘  │
└─────────────────────────────────────────┘
```

## Features

- **Parallel execution**: Run N workers + M auditors
- **Lock-based coordination**: No duplicate work
- **Auto-recovery**: Resume interrupted tasks
- **Configurable**: YAML-based configuration
- **GitHub native**: Uses Issues, PRs, and Labels

## Quick Start

```bash
# Install
bun add -g claude-agent-swarm

# Initialize config
swarm init

# Start workers
swarm start --workers 3 --auditors 2
```

## Configuration

```yaml
# swarm.config.yaml
repo: owner/repo
branch: develop

labels:
  todo: "status:todo"
  doing: "status:doing"
  audit: "status:audit"
  done: "status:done"
  blocked: "blocked"

worker:
  prompt: ./prompts/worker.md
  timeout: 30m

auditor:
  prompt: ./prompts/auditor.md
  timeout: 15m
```

## Requirements

- [Claude Code](https://claude.ai/claude-code) CLI installed
- GitHub CLI (`gh`) authenticated
- Bun or Node.js 20+

## License

MIT
