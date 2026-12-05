# Song

Song: helps you shape the prompt for your song — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished song is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install song@megascenes
```

## Connecting
- Song talks to the MegaScenes server at `https://megascenes.com/api/claude/song/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The song plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "A happy pop birthday song for Anna"
- "A country song about a road trip with my dog"
- "Sing these lyrics as an acoustic ballad"

## Data and privacy
What you give for the song (the theme, your lyrics if you give them, the genre, the mood and the voice) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
