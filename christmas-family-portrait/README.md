# Christmas Family Portrait

Christmas Family Portrait: helps you shape the prompt for your christmas family portrait — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished christmas family portrait is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install christmas-family-portrait@megascenes
```

## Connecting
- Christmas Family Portrait talks to the MegaScenes server at `https://megascenes.com/api/claude/christmas-family-portrait/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Christmas family portraits show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a Christmas family portrait by the tree from my latest MegaScenes photos"
- "Put our family in matching red sweaters in front of a snowy cabin"
- "Create a painted Christmas portrait of my family"

## Data and privacy
What you give for the Christmas family portrait (the pictures you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
