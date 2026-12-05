# Photo Editor

Photo Editor: helps you shape the prompt for your photo editor — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished photo editor is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install photo-editor@megascenes
```

## Connecting
- Photo Editor talks to the MegaScenes server at `https://megascenes.com/api/claude/image-editor/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The image edits show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Replace the background of my latest MegaScenes photo with a beach"
- "Remove the person on the left from my last photo"
- "Turn my latest image into a watercolor painting"

## Data and privacy
What you give for the image edit (the photo you pick from your library and the change you describe) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
