# Music

Music: helps you shape the prompt for your music — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished music is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install music@megascenes
```

## Connecting
- Music talks to the MegaScenes server at `https://megascenes.com/api/claude/music/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The track plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "Upbeat lo-fi hip hop for a study vlog, no vocals"
- "Epic orchestral trailer music with drums, 60 seconds"
- "A cheerful acoustic jingle for a bakery ad"

## Data and privacy
What you give for the track (the genre, the mood, the instruments and the tempo) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
