# 3D Animation

3D Animation: helps you shape the prompt for your 3d animation — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished 3d animation is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install 3d-animation@megascenes
```

## Connecting
- 3D Animation talks to the MegaScenes server at `https://megascenes.com/api/claude/3d-animation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "A curious fox exploring a snowy forest, 3D animated look, 16:9"
- "A little dragon learning to fly over a village, vertical clip"
- "A robot watering plants on a sunny balcony, square"

## Data and privacy
What you give for the clip (the scene you describe and the picture you pick from your library, if any) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
