# Pet Memorial Portraits

Pet Memorial Portraits: helps you shape the prompt for your pet memorial portrait — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished pet memorial portrait is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install pet-memorial-portrait@megascenes
```

## Connecting
- Pet Memorial Portraits talks to the MegaScenes server at `https://megascenes.com/api/claude/pet-memorial-portrait/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The pet memorial portraits show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A memorial portrait of my dog in a sunlit meadow from my latest MegaScenes photo"
- "A soft watercolor of my cat among the stars with the name Luna"
- "My dog Max under a rainbow, as an oil painting"

## Data and privacy
What you give for the pet memorial portrait (the picture you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
