# MegaScenes

MegaScenes: helps you shape the prompt for your megascenes — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished megascenes is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install megascenes@megascenes
```

## Connecting
- MegaScenes talks to the MegaScenes server at `https://megascenes.com/api/claude/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Results play or show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a 9:16 clip of a neon city in the rain with Kling, tell me the price first"
- "Create a product shot of a ceramic mug on a marble table, 4:5"
- "Turn this paragraph into a warm British narration"

## Data and privacy
Your prompts, the settings you choose and the library files you pass goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
