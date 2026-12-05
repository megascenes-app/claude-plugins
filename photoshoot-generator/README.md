# Photoshoot Generator

Photoshoot Generator: helps you shape the prompt for your photoshoot generator — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished photoshoot generator is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install photoshoot-generator@megascenes
```

## Connecting
- Photoshoot Generator talks to the MegaScenes server at `https://megascenes.com/api/claude/photoshoot/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The photoshoots show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a golden hour city photoshoot from my latest MegaScenes photo"
- "Put me in a studio shoot with a blue backdrop"
- "Create a cafe portrait of me in a denim jacket"

## Data and privacy
What you give for the photoshoot (the photo you pick from your library and the scene, outfit and style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
