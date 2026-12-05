# Professional Headshots

Professional Headshots: helps you shape the prompt for your professional headshots — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished professional headshots is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install professional-headshots@megascenes
```

## Connecting
- Professional Headshots talks to the MegaScenes server at `https://megascenes.com/api/claude/headshot/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The headshots show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a professional headshot from my latest MegaScenes photo"
- "Turn my portrait photo into a LinkedIn headshot in a navy suit"
- "Create a creative headshot of me on a gray studio background"

## Data and privacy
What you give for the headshot (the photo you pick from your library and the outfit, background and style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
