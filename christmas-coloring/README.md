# Christmas Coloring Pages

Christmas Coloring Pages: helps you shape the prompt for your christmas coloring — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished christmas coloring is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install christmas-coloring@megascenes
```

## Connecting
- Christmas Coloring Pages talks to the MegaScenes server at `https://megascenes.com/api/claude/christmas-coloring/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Christmas coloring pages show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Christmas coloring page of a reindeer with a scarf, simple shapes"
- "A detailed Christmas ornament mandala coloring page for adults"
- "A coloring page of a gingerbread house with candy canes"

## Data and privacy
What you give for the Christmas coloring page (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
