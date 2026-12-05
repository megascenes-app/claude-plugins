# Dog Photoshoot

Dog Photoshoot: helps you shape the prompt for your dog photoshoot — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished dog photoshoot is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install dog-photoshoot@megascenes
```

## Connecting
- Dog Photoshoot talks to the MegaScenes server at `https://megascenes.com/api/claude/dog-photoshoot/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The dog photos show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A studio photo of my dog with a pastel backdrop from my latest MegaScenes photo"
- "My dog in autumn leaves in a park, wearing a red bandana"
- "A magazine editorial portrait of my dog in a bow tie, black and white"

## Data and privacy
What you give for the dog photo (the picture you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
