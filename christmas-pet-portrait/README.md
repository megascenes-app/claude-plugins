# Christmas Pet Portraits

Christmas Pet Portraits: helps you shape the prompt for your christmas pet portrait — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished christmas pet portrait is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install christmas-pet-portrait@megascenes
```

## Connecting
- Christmas Pet Portraits talks to the MegaScenes server at `https://megascenes.com/api/claude/christmas-pet-portrait/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Christmas pet portraits show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Put a Santa hat on my dog from my latest MegaScenes photo"
- "Make a Christmas portrait of my cat sleeping by the tree"
- "Paint my pet in a knitted holiday sweater"

## Data and privacy
What you give for the Christmas pet portrait (the picture you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
