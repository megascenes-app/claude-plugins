# Logo Maker

Logo Maker: helps you shape the prompt for your logo maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished logo maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install logo-maker@megascenes
```

## Connecting
- Logo Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/logo/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The logo concepts show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A minimal logo for Northwind Coffee, a specialty roaster, navy and cream"
- "Mascot logo for a kids' coding school called Byte Club"
- "Three emblem concepts for a craft brewery named Old Anchor"

## Data and privacy
What you give for the logo concept (the brand name, the business, the colors and the symbol idea) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
