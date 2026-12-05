# Graffiti Generator

Graffiti Generator: helps you shape the prompt for your graffiti generator — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished graffiti generator is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install graffiti-generator@megascenes
```

## Connecting
- Graffiti Generator talks to the MegaScenes server at `https://megascenes.com/api/claude/graffiti/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The graffiti pieces show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make graffiti of the name MAYA in bubble letters"
- "Paint DREAM BIG in wildstyle on a brick wall"
- "Create a neon 3D graffiti tag of my name, Leo"

## Data and privacy
What you give for the graffiti piece (the text, style, surface and colors) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
