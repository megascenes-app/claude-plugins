# Voice Changer

Voice Changer: helps you shape the prompt for your voice changer — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished voice changer is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install voice-changer@megascenes
```

## Connecting
- Voice Changer talks to the MegaScenes server at `https://megascenes.com/api/claude/voice-changer/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The new recording plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "Change the voice of my latest MegaScenes recording to a deep narrator"
- "Which voices can I use for my voice note?"
- "Make my last recording sound like a warm female narrator"

## Data and privacy
What you give for the voice change (the recording you pick from your library and the voice you choose) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
