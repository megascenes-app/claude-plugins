# Landscape Design

Landscape Design: helps you shape the prompt for your landscape design — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished landscape design is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install landscape-design@megascenes
```

## Connecting
- Landscape Design talks to the MegaScenes server at `https://megascenes.com/api/claude/landscape-design/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The landscape designs show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Redesign my latest MegaScenes garden photo in Mediterranean style"
- "Design a small Japanese style backyard with a stone path"
- "Turn my last patio photo into a modern outdoor lounge"

## Data and privacy
What you give for the landscape design (the photo you pick from your library, if any, and the style you describe) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
