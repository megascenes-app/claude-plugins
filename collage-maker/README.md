# Collage Maker

Collage Maker: helps you pick 2 to 14 photos from your library and exports them as one finished collage sheet — grid or strip — saved in your MegaScenes account.

Limits: the collage is arranged from your own photos, in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install collage-maker@megascenes
```

## Connecting
- Collage Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/collage-maker/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The collages show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a polaroid collage from my last 6 MegaScenes photos"
- "Create a birthday collage with my latest photos"
- "Arrange my recent trip photos into a travel poster"

## Data and privacy
What you give for the collage (the photos you pick from your library and the layout and style you describe) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
