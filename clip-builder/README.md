# Clip Builder

Clip Builder: helps you shape the prompt for your clip — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished video is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install clip-builder@megascenes
```

## Connecting
- Clip Builder talks to the MegaScenes server at `https://megascenes.com/api/claude/video/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "A 5-second 9:16 shot of a barista pouring latte art, slow motion"
- "Drone shot over a misty mountain lake at sunrise, 16:9"
- "A product reveal of white sneakers spinning on a pedestal"

## Data and privacy
What you give for the clip (the description of the scene, the length and the aspect ratio) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
