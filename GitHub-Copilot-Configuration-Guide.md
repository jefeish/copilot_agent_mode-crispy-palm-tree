# GitHub Copilot Configuration Guide 🏴‍☠️

Ahoy! This be yer treasure map to all the GitHub Copilot configuration options in the `.github/` folder. Each of these directories and files controls how Copilot behaves in VS Code, matey!

## 📁 Directory Structure Overview

```
.github/
├── agents/                    # Custom AI agents for specific tasks
├── chatmodes/                 # Specialized chat interaction modes
├── copilot-instructions.md    # Repository-wide Copilot behavior rules
├── instructions/              # Path-scoped instruction files
├── models/                    # Model configuration and selection
├── prompts/                   # Reusable prompt templates
└── workflows/                 # GitHub Actions (standard GitHub feature)
```

## 🤖 `.github/agents/`

**Purpose**: Define custom AI agents with specialized personalities and capabilities  
**VS Code Integration**: Accessible through Copilot Chat agent selector (@agent-name)  
**File Format**: `.agent.md` files

**Current Agents**:
- `mermaid-agent.md` - Specialized agent for creating Mermaid diagrams
- `pirate.agent.md` - Arrr! The very agent ye be talkin' to right now! 🏴‍☠️

**Usage**: 
- Open Copilot Chat panel (Ctrl+Alt+I / Cmd+Alt+I)
- Type `@agent-name` in the chat input to activate a specific agent

---

## 💬 `.github/chatmodes/`

**Purpose**: Create specialized conversation modes that change how Copilot interacts  
**VS Code Integration**: Available in Copilot Chat panel via mode selector dropdown  
**File Format**: `.chatmode.md` files

**Current Chat Modes**:
- `BDD.chatmode.md` - Behavior-Driven Development focused conversations
- `ModelSelection.chatmode.md` - Help with choosing appropriate AI models
- `Plan.chatmode.md` - Strategic planning and architecture discussions
- `RefinePrompt.chatmode.md` - Optimize and improve prompt engineering

**Usage**: 
- Open Copilot Chat panel (Ctrl+Alt+I / Cmd+Alt+I or click GitHub Copilot icon in Activity Bar)
- Look for mode selector dropdown near the chat input
- Select desired chat mode to change conversation style

---

## 📋 `.github/copilot-instructions.md`

**Purpose**: Repository-wide instructions that apply to all Copilot interactions  
**VS Code Integration**: Automatically loaded as context for all Copilot requests  
**Scope**: Global - affects entire repository

**Usage**: Automatically active - no manual activation required

---

## 🎯 `.github/instructions/`

**Purpose**: Path-scoped instructions that apply to specific file patterns  
**VS Code Integration**: Automatically loaded when working with matching file paths  
**File Format**: `.instructions.md` files

**Current Instructions**:
- `api.instructions.md` - Rules for API-related files (`api/src/**/*.ts`, etc.)
- `database.instructions.md` - Database schema and migration guidelines
- `frontend.instructions.md` - React + Vite + Tailwind specific guidance

**Usage**: Automatically active when editing files that match the `applyTo` patterns

---

## 🎛️ `.github/models/`

**Purpose**: Configure model selection and behavior for specific scenarios  
**VS Code Integration**: Controls which AI model Copilot uses for different tasks  
**File Format**: `.prompt.yml` files

**Current Models**:
- `failed-run-analyze.prompt.yml` - Model configuration for analyzing failed runs

**Usage**: Automatically applied based on context and task type

---

## 🎨 `.github/prompts/`

**Purpose**: Reusable prompt templates for common development tasks  
**VS Code Integration**: Can be loaded via tasks or copied to clipboard  
**File Format**: `.prompt.md` files

**Current Prompts**:
- `check-dry-violations.prompt.md` - Analyze code for DRY principle violations
- `code-injection.prompt.md` - Security analysis for code injection vulnerabilities
- `demo-cart-page.prompt.md` - Demo cart page implementation
- `demo-unit-test-coverage.prompt.md` - Unit test coverage analysis
- `handoff-to-copilot-coding-agent.prompt.md` - Handoff instructions for coding agents
- `model-compare.prompt.md` - Compare different AI model outputs
- `pirate.prompt.md` - Arrr! Pirate-themed prompts

**Usage**: 
- Use VS Code tasks to load prompts into editor
- Copy to clipboard via tasks and paste into Copilot Chat
- Reference in conversations for consistent prompt patterns

---

## 🛠️ How These Apply to VS Code & Copilot

### **Accessing Copilot Chat Panel**
The "Copilot Chat interface" refers to the dedicated chat panel in VS Code:

**How to Open**:
- **Keyboard**: `Ctrl+Alt+I` (Windows/Linux) or `Cmd+Alt+I` (Mac)
- **Activity Bar**: Click the GitHub Copilot icon in the left Activity Bar
- **Command Palette**: `Ctrl+Shift+P` / `Cmd+Shift+P` → "GitHub Copilot: Open Chat"

**Features in Chat Panel**:
- Chat input box (where ye type yer questions)
- Agent selector (@ symbol to call agents like @pirate)  
- Mode selector dropdown (near chat input, for chatmodes)
- Chat history and conversation threads

### **Automatic Loading**
- `copilot-instructions.md` and `instructions/*.md` files are automatically loaded as context
- Path-scoped instructions activate when editing matching files

### **Manual Activation**
- **Agents**: Open Copilot Chat panel (Ctrl+Alt+I / Cmd+Alt+I), then type `@agent-name`
- **Chat Modes**: Open Copilot Chat panel, look for mode selector dropdown near chat input
- **Prompts**: Load via VS Code Command Palette (Ctrl+Shift+P / Cmd+Shift+P) → search for task names, or copy/paste

### **Context Hierarchy**
1. **Repository-wide**: `copilot-instructions.md` (always active)
2. **Path-scoped**: `instructions/*.instructions.md` (file-pattern specific)
3. **Agent/Mode**: Custom agents and chat modes (manually activated)
4. **Prompts**: Reusable templates (task-loaded or manual)

### **Benefits**
- **Consistency**: All team members get the same Copilot behavior
- **Specialization**: Different rules for different parts of the codebase
- **Reusability**: Prompt templates for common tasks
- **Flexibility**: Multiple interaction modes for different scenarios

---

*Set sail with confidence, knowing yer Copilot be properly configured for smooth sailing! ⚓*