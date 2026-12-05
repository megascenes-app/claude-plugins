# Family Crests

Family Crests: helps you shape the prompt for your family crests — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished family crests is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install family-crests@megascenes
```

## Connecting
- Family Crests talks to the MegaScenes server at `https://megascenes.com/api/claude/family-crest/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The family crests show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Design a family crest for the O'Brien family with a lion"
- "Make a coat of arms for the Rossi family in blue and gold"
- "Create a modern family crest with the motto Strength and Honor"

## Data and privacy
What you give for the family crest (the surname, motto, symbols, colors and style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
