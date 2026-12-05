# Pumpkin Carving Stencils

Pumpkin Carving Stencils: helps you shape the prompt for your pumpkin stencil — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished pumpkin stencil is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install pumpkin-stencil@megascenes
```

## Connecting
- Pumpkin Carving Stencils talks to the MegaScenes server at `https://megascenes.com/api/claude/pumpkin-stencil/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The pumpkin carving stencils show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A pumpkin carving stencil of a grinning jack-o'-lantern face, simple cuts"
- "A detailed stencil of a haunted house with bats for an experienced carver"
- "A stencil of a black cat sitting on a crescent moon"

## Data and privacy
What you give for the pumpkin carving stencil (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
