# Pixel Art Maker

Pixel Art Maker: helps you shape the prompt for your pixel art maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished pixel art maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install pixel-art-maker@megascenes
```

## Connecting
- Pixel Art Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/pixel-art/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The pixel art images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A 16-bit knight with a glowing sword"
- "An isometric cozy cabin at night"
- "8-bit potion icons in five colors"

## Data and privacy
What you give for the pixel art image (the subject and the pixel style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
