# Wedding Song Maker

Wedding Song Maker: helps you shape the prompt for your wedding song — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished wedding song is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install wedding-song@megascenes
```

## Connecting
- Wedding Song Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/wedding-song/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The wedding song plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "A romantic ballad for Giulia and Marco, who met on a train to Rome"
- "An upbeat soul song for our wedding entrance about the dog we adopted"
- "An acoustic duet for our first dance"

## Data and privacy
What you give for the wedding song (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
