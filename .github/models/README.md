# Models

⚠️ **DEPRECATED** - Model configurations have been superseded by agent-based model selection.

Model configuration files in this folder represent a legacy approach to specifying AI models for GitHub Copilot. This functionality has been integrated into the **Agents** framework, which provides enhanced model selection and management capabilities.

## Migration Path

Model selection and configuration should now be handled within **[agents/](./../agents/)** definitions. Agents provide:
- Dynamic model selection based on task context
- Better performance optimization
- More granular control over model behavior per agent
- Integrated model routing and fallback strategies

For guidance on configuring models within agents, see the [agents/README.md](./../agents/README.md).
