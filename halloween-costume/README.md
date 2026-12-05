# Halloween Costume Photos

Halloween Costume Photos: helps you shape the prompt for your halloween costume — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished halloween costume is created in your MegaScenes account. Not for sexual or adult content.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install halloween-costume@megascenes
```

## Connecting
- Halloween Costume Photos talks to the MegaScenes server at `https://megascenes.com/api/claude/halloween-costume/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Halloween costume photos show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a Halloween photo of me as a witch with a pointed hat from my latest MegaScenes selfie"
- "Put me in a haunted mansion as a vintage vampire"
- "Create a fun photo of me as a pirate captain in a pumpkin patch at dusk"

## Data and privacy
What you give for the Halloween costume photo (the picture you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
