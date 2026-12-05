# Channel Banners

Channel Banners: helps you shape the prompt for your channel banners — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished channel banners is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install channel-banners@megascenes
```

## Connecting
- Channel Banners talks to the MegaScenes server at `https://megascenes.com/api/claude/youtube-banner/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The channel banners show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a YouTube banner for my cooking channel Spice Lab"
- "Design a gaming channel banner for PixelRush with a neon look"
- "Create a minimal travel channel banner with the tagline Go Further"

## Data and privacy
What you give for the channel banner (the channel name, tagline, theme and style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
