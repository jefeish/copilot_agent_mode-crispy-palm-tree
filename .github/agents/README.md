# Agents

This folder contains custom GitHub Copilot agents that handle specialized coding tasks. Agents can work autonomously, execute multi-step workflows, and integrate with your IDE via Copilot Chat. Each file defines an agent's behavior, available tools, and model preferences.

## Agent Configuration Format

Here is a sample agent configuration file, the full list of supported attributes and values can be found in ['Custom Agents in VS Code'](https://code.visualstudio.com/docs/copilot/customization/custom-agents).

```markdown
---
description: Generate an implementation plan for new features or refactoring existing code.
name: Planner
model: ['Claude Opus 4.5', 'GPT-5.2']  # Tries models in order
tools: ['fetch', 'githubRepo', 'search', 'usages']
---
```
