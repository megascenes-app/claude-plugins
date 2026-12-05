# Floor Plans

Floor Plans: helps you shape the prompt for your floor plans — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished floor plans is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install floor-plans@megascenes
```

## Connecting
- Floor Plans talks to the MegaScenes server at `https://megascenes.com/api/claude/floor-plan/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The floor plans show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Draw a floor plan of a two bedroom apartment with an open kitchen"
- "Make a furnished top view floor plan of a small studio flat"
- "Redraw my latest MegaScenes sketch as a clean floor plan"

## Data and privacy
What you give for the floor plan (the rooms and style you describe and the sketch you pick from your library, if any) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
