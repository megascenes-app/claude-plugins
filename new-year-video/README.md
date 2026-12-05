# New Year Video Maker

New Year Video Maker: helps you shape the prompt for your new year video — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished new year video is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install new-year-video@megascenes
```

## Connecting
- New Year Video Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/new-year-video/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "A Happy New Year video with fireworks over the sea for the whole family"
- "A neon countdown in the city that ends with Happy New Year 2027!"
- "A snowy village at midnight with fireworks, tall for stories"

## Data and privacy
What you give for the clip (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
