# Easter Greeting Images

Easter Greeting Images: helps you shape the prompt for your easter greeting — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished easter greeting is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install easter-greeting@megascenes
```

## Connecting
- Easter Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/easter-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Easter greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Happy Easter image with painted eggs in a basket for my family group chat"
- "A cute cartoon bunny in a spring meadow with the words Happy Easter 2027"
- "An elegant image of white lilies at sunrise with the words Peace and joy this Easter"

## Data and privacy
What you give for the Easter greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
