# Valentine Song Maker

Valentine Song Maker: helps you shape the prompt for your valentine song — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished valentine song is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install valentine-song@megascenes
```

## Connecting
- Valentine Song Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/valentine-song/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Valentine song plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "A Valentine's R&B song for Sofia about our first date in the rain"
- "A funny pop Valentine song for Luca about his terrible jokes"
- "An acoustic duet for Elena for our first Valentine's Day together"

## Data and privacy
What you give for the Valentine song (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
