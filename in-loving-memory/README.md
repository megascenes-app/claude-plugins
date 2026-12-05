# In Loving Memory

In Loving Memory: helps you shape the prompt for your in loving memory — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished in loving memory is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install in-loving-memory@megascenes
```

## Connecting
- In Loving Memory talks to the MegaScenes server at `https://megascenes.com/api/claude/in-loving-memory/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The memorial cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A memorial card in loving memory of Rosa Bianchi, 1941 - 2026, with white lilies"
- "A funeral program cover with a dove and the words Forever in our hearts"
- "A remembrance sign with a candle and a short verse I will write"

## Data and privacy
What you give for the memorial card (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
