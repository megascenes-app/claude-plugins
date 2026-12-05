# Interior Design

Interior Design: helps you shape the prompt for your interior design — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished interior design is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install interior-design@megascenes
```

## Connecting
- Interior Design talks to the MegaScenes server at `https://megascenes.com/api/claude/interior-design/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The room designs show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Redesign my latest MegaScenes room photo in Japandi style"
- "Design a cozy Scandinavian living room with a reading corner"
- "Turn my last kitchen photo into an industrial style kitchen"

## Data and privacy
What you give for the room design (the room photo you pick from your library, if any, and the style you describe) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
