# Birthday Coloring Pages

Birthday Coloring Pages: helps you shape the prompt for your birthday coloring — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished birthday coloring is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install birthday-coloring@megascenes
```

## Connecting
- Birthday Coloring Pages talks to the MegaScenes server at `https://megascenes.com/api/claude/birthday-coloring/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The birthday coloring pages show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A birthday coloring page of a dinosaur with a party hat, simple shapes"
- "A detailed birthday cake mandala coloring page for adults"
- "A coloring page of balloons and presents with the name Mia"

## Data and privacy
What you give for the birthday coloring page (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
