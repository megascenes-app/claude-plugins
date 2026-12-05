# Business Card Maker

Business Card Maker: helps you shape the prompt for your business card maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished business card maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install business-card-maker@megascenes
```

## Connecting
- Business Card Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/business-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The business cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a minimal business card for Anna Rossi, interior designer"
- "Design an elegant black and gold business card for my bakery"
- "Create a bold business card for a personal trainer"

## Data and privacy
What you give for the business card (the name, title, contact details and style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
