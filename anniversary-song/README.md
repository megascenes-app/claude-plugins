# Anniversary Song Maker

Anniversary Song Maker: helps you shape the prompt for your anniversary song — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished anniversary song is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install anniversary-song@megascenes
```

## Connecting
- Anniversary Song Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/anniversary-song/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The anniversary song plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "A romantic ballad for Giulia and Marco's 10th anniversary about their first apartment"
- "A jazz duet for my parents' 40th anniversary"
- "An acoustic anniversary song about our trip to Japan and Sunday dinners"

## Data and privacy
What you give for the anniversary song (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
