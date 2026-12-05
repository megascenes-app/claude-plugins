# Hanukkah Greeting Images

Hanukkah Greeting Images: helps you shape the prompt for your hanukkah greeting — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished hanukkah greeting is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install hanukkah-greeting@megascenes
```

## Connecting
- Hanukkah Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/hanukkah-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Hanukkah greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Happy Hanukkah image with a glowing menorah by a window at night"
- "An elegant blue and silver Hanukkah image with dreidels for my group chat"
- "A watercolor image of Hanukkah candles with the words Chag Sameach, tall for my status"

## Data and privacy
What you give for the Hanukkah greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
