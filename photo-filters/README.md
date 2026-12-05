# Photo Filters

Photo Filters: helps you shape the prompt for your photo filters — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished photo filters is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install photo-filters@megascenes
```

## Connecting
- Photo Filters talks to the MegaScenes server at `https://megascenes.com/api/claude/photo-filter/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The filtered photos show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Turn my latest MegaScenes photo into a watercolor painting"
- "Make my last photo look like a pencil sketch"
- "Give my portrait photo a soft hand-painted anime look"

## Data and privacy
What you give for the filtered photo (the photo you pick from your library and the style you choose) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
