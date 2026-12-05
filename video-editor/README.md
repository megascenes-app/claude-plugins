# Video Editor

Video Editor: helps you shape the prompt for your video editor — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished video editor is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install video-editor@megascenes
```

## Connecting
- Video Editor talks to the MegaScenes server at `https://megascenes.com/api/claude/video-editor/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Edits take one to a few minutes: Claude checks on progress, and the video plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "Turn my latest video into a hand-drawn watercolor animation"
- "Reframe the beach clip to 9:16 for reels"
- "Extend the drone shot by 5 seconds as the camera pulls back"

## Data and privacy
What you give for the edit (the video and any audio or image you pick from your library, and the change you describe) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
