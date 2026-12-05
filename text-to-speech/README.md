# Text to Speech

Text to Speech: helps you shape the prompt for your text to speech — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished text to speech is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install text-to-speech@megascenes
```

## Connecting
- Text to Speech talks to the MegaScenes server at `https://megascenes.com/api/claude/voiceover/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The voice-over plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "Read this product description in a calm female voice"
- "A 30-second ad voice-over, energetic, American English"
- "Narrate the first chapter of my story in a deep male voice"

## Data and privacy
What you give for the voice-over (the script and the voice) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
