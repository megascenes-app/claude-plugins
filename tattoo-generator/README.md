# Tattoo Generator

Tattoo Generator: helps you shape the prompt for your tattoo generator — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished tattoo generator is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install tattoo-generator@megascenes
```

## Connecting
- Tattoo Generator talks to the MegaScenes server at `https://megascenes.com/api/claude/tattoo/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The tattoo designs show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A fine line wolf under a crescent moon for the forearm"
- "A Japanese koi fish, traditional style"
- "A minimalist lotus with the name Mia"

## Data and privacy
What you give for the tattoo design (the idea, the style and the placement) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
