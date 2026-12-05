# Easter Coloring Pages

Easter Coloring Pages: helps you shape the prompt for your easter coloring — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished easter coloring is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install easter-coloring@megascenes
```

## Connecting
- Easter Coloring Pages talks to the MegaScenes server at `https://megascenes.com/api/claude/easter-coloring/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Easter coloring pages show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "An Easter coloring page of a bunny with a basket of eggs, simple shapes"
- "A detailed Easter egg mandala coloring page for adults"
- "A coloring page of chicks in a spring meadow"

## Data and privacy
What you give for the Easter coloring page (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
