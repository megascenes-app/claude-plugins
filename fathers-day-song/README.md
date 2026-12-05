# Father's Day Song Maker

Father's Day Song Maker: helps you shape the prompt for your fathers day song — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished fathers day song is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install fathers-day-song@megascenes
```

## Connecting
- Father's Day Song Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/fathers-day-song/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Father's Day song plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "A country song for Dad about our fishing trips and his terrible jokes"
- "A classic rock song for Papa Joe about fixing the old car together"
- "An acoustic Father's Day ballad for my dad, sung as a duet"

## Data and privacy
What you give for the Father's Day song (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
