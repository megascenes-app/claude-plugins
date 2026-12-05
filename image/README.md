# Image

Image: helps you shape the prompt for your image — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished image is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install image@megascenes
```

## Connecting
- Image talks to the MegaScenes server at `https://megascenes.com/api/claude/image/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A cozy reading nook with rain on the window, watercolor"
- "Four variations of a cyberpunk fox mascot, square"
- "A 16:9 banner of a mountain lake at sunrise"

## Data and privacy
What you give for the image (the description, the style and the aspect ratio) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
