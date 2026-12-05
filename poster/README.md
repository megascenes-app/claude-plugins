# Poster

Poster: helps you shape the prompt for your poster — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished poster is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install poster@megascenes
```

## Connecting
- Poster talks to the MegaScenes server at `https://megascenes.com/api/claude/poster/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The posters show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A retro poster for Jazz Night, Friday 8 pm at Blue Room, free entry"
- "A summer sale flyer: 30% off everything this weekend"
- "A minimal poster for a yoga retreat in Bali"

## Data and privacy
What you give for the poster (the headline, the details, the theme and the style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
