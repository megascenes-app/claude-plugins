# Lip Sync

Lip Sync: helps you shape the prompt for your lip sync — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished lip sync is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install lip-sync@megascenes
```

## Connecting
- Lip Sync talks to the MegaScenes server at `https://megascenes.com/api/claude/lip-sync/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "Lip-sync my latest MegaScenes video to my latest recording"
- "Which of my videos can I lip-sync?"
- "Match the lips in my last clip to my new voice-over"

## Data and privacy
What you give for the clip (the video and the recording you pick from your library) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
