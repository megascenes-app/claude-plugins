# Trading Cards

Trading Cards: helps you shape the prompt for your trading cards — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished trading cards is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install trading-cards@megascenes
```

## Connecting
- Trading Cards talks to the MegaScenes server at `https://megascenes.com/api/claude/trading-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The trading cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a legendary trading card of a fire dragon with 3000 attack"
- "Turn my latest MegaScenes dog photo into a trading card"
- "Design a fantasy hero card called Storm Knight"

## Data and privacy
What you give for the trading card (the card name, stats and style, and the photo you pick from your library, if any) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
