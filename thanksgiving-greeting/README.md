# Thanksgiving Greeting Images

Thanksgiving Greeting Images: helps you shape the prompt for your thanksgiving greeting — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished thanksgiving greeting is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install thanksgiving-greeting@megascenes
```

## Connecting
- Thanksgiving Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/thanksgiving-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Thanksgiving greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Happy Thanksgiving image with a harvest table and candles for my family group chat"
- "A vintage postcard Thanksgiving image with pumpkins on a porch"
- "A watercolor image of golden leaves with the words Thankful and blessed, tall for my status"

## Data and privacy
What you give for the Thanksgiving greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
