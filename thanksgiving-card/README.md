# Thanksgiving Card Maker

Thanksgiving Card Maker: helps you shape the prompt for your thanksgiving card — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished thanksgiving card is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install thanksgiving-card@megascenes
```

## Connecting
- Thanksgiving Card Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/thanksgiving-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Thanksgiving cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Thanksgiving card with autumn leaves that says Happy Thanksgiving, signed With love, the Johnsons"
- "A warm watercolor Thanksgiving card for Grandma and Grandpa: Grateful for you"
- "A minimal Thanksgiving card for my clients: Thankful for a great 2026"

## Data and privacy
What you give for the Thanksgiving card (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
