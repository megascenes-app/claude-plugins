# Thumbnail Maker

Thumbnail Maker: helps you shape the prompt for your thumbnail maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished thumbnail maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install thumbnail-maker@megascenes
```

## Connecting
- Thumbnail Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/thumbnail/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The thumbnails show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Thumbnail for 'I tried 30 coffees in 30 days', text: 30 COFFEES"
- "A shocked chef next to a giant burger, text: TOO BIG?"
- "A laptop with flames, text: DON'T DO THIS"

## Data and privacy
What you give for the thumbnail (the video title, the scene and the words for the image) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
