# New Year Greeting Images

New Year Greeting Images: helps you shape the prompt for your new year greeting — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished new year greeting is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install new-year-greeting@megascenes
```

## Connecting
- New Year Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/new-year-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The New Year greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Happy New Year 2027 image with fireworks over a city skyline"
- "An elegant gold and black New Year image for my group chat"
- "A neon image with sparklers and the words New year, new adventures"

## Data and privacy
What you give for the New Year greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
