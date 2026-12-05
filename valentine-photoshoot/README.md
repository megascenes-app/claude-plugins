# Valentine Photoshoot

Valentine Photoshoot: helps you shape the prompt for your valentine photoshoot — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished valentine photoshoot is created in your MegaScenes account. Not for sexual or adult content.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install valentine-photoshoot@megascenes
```

## Connecting
- Valentine Photoshoot talks to the MegaScenes server at `https://megascenes.com/api/claude/valentine-photoshoot/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Valentine photos show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a Valentine's photo of us with red roses and candlelight from my latest MegaScenes photo"
- "Put me on a rooftop at sunset in a red dress"
- "Create a black and white photo of the two of us in Paris at night"

## Data and privacy
What you give for the Valentine photo (the pictures you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
