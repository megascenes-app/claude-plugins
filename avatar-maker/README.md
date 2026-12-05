# Avatar Maker

Avatar Maker: helps you shape the prompt for your avatar maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished avatar maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install avatar-maker@megascenes
```

## Connecting
- Avatar Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/avatar/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The avatars show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A 3D cartoon avatar of a woman with curly red hair and glasses"
- "An anime avatar of a gamer with headphones"
- "A pixel art avatar of a bearded hiker"

## Data and privacy
What you give for the avatar (the description and the style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
