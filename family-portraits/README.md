# Family Portraits

Family Portraits: helps you shape the prompt for your family portraits — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished family portraits is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install family-portraits@megascenes
```

## Connecting
- Family Portraits talks to the MegaScenes server at `https://megascenes.com/api/claude/family-portrait/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The family portraits show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a family portrait from my latest MegaScenes photos"
- "Turn our family photos into a classic studio portrait"
- "Create a painted holiday portrait of my family"

## Data and privacy
What you give for the family portrait (the photos you pick from your library and the style, setting and outfits) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
