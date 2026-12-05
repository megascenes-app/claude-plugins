# Birthday Video Maker

Birthday Video Maker: helps you shape the prompt for your birthday video — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished birthday video is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install birthday-video@megascenes
```

## Connecting
- Birthday Video Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/birthday-video/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "A birthday video for Anna with a cake, glowing candles, balloons and confetti"
- "A neon disco birthday video where a voice says Happy birthday, Sam!"
- "A tall birthday video of a garden party at sunset for my stories"

## Data and privacy
What you give for the clip (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
