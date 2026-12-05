# New Year Photoshoot

New Year Photoshoot: helps you shape the prompt for your new year photoshoot — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished new year photoshoot is created in your MegaScenes account. Not for sexual or adult content.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install new-year-photoshoot@megascenes
```

## Connecting
- New Year Photoshoot talks to the MegaScenes server at `https://megascenes.com/api/claude/new-year-photoshoot/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The New Year photos show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a New Year's Eve photo of me with fireworks from my latest MegaScenes selfie"
- "Put me in a sequin dress with gold confetti and 2027 balloons"
- "Create a candid party photo of me holding sparklers"

## Data and privacy
What you give for the New Year photo (the picture you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
