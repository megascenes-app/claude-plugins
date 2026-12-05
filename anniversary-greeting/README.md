# Anniversary Greeting Images

Anniversary Greeting Images: helps you shape the prompt for your anniversary greeting — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished anniversary greeting is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install anniversary-greeting@megascenes
```

## Connecting
- Anniversary Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/anniversary-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The anniversary greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Happy Anniversary image with red roses and glowing candles"
- "A Happy 25th Anniversary image in elegant gold for my parents"
- "A beach at sunset with the words Happy Anniversary, my love, tall for my status"

## Data and privacy
What you give for the anniversary greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
