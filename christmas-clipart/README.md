# Christmas Clipart

Christmas Clipart: helps you shape the prompt for your christmas clipart — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished christmas clipart is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install christmas-clipart@megascenes
```

## Connecting
- Christmas Clipart talks to the MegaScenes server at `https://megascenes.com/api/claude/christmas-clipart/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Christmas clipart images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A cute watercolor snowman clipart on a white background"
- "A set of flat red and gold Christmas ornaments as stickers"
- "A sprig of holly with berries, vintage illustration style"

## Data and privacy
What you give for the Christmas clipart image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
