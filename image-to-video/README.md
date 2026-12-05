# Image to Video

Image to Video: helps you shape the prompt for your image to video — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished image to video is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install image-to-video@megascenes
```

## Connecting
- Image to Video talks to the MegaScenes server at `https://megascenes.com/api/claude/animate/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "Animate the lighthouse image with waves crashing and a slow push in"
- "Make the logo glow and rotate gently for an intro"
- "Add drifting fog and moving clouds to the forest picture"

## Data and privacy
What you give for the clip (the picture you pick from your library and the motion you describe) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
