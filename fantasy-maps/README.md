# Fantasy Maps

Fantasy Maps: helps you shape the prompt for your fantasy maps — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished fantasy maps is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install fantasy-maps@megascenes
```

## Connecting
- Fantasy Maps talks to the MegaScenes server at `https://megascenes.com/api/claude/fantasy-map/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The fantasy maps show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Draw a parchment map of an island kingdom called Varn"
- "Make a fantasy map with three kingdoms and a desert in the south"
- "Create an ink map of a mountain realm for my campaign"

## Data and privacy
What you give for the fantasy map (the world, place names and style you describe) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
