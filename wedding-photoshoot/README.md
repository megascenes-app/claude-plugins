# Wedding Photoshoot

Wedding Photoshoot: helps you shape the prompt for your wedding photoshoot — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished wedding photoshoot is created in your MegaScenes account. Not for sexual or adult content.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install wedding-photoshoot@megascenes
```

## Connecting
- Wedding Photoshoot talks to the MegaScenes server at `https://megascenes.com/api/claude/wedding-photoshoot/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The wedding photos show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a pre-wedding photo of us in a vineyard at golden hour from my latest MegaScenes photo"
- "Put the two of us on a beach at sunset in a white dress and a navy suit"
- "Create a black and white photo of us on a Paris street at night"

## Data and privacy
What you give for the wedding photo (the pictures you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
