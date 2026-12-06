# Clip Draft Builder

Clip Draft Builder: helps you shape the brief for a clip together in the chat and saves it as a draft in your MegaScenes Studio, ready to open already filled in. Free: no credits.

Limits: the draft holds your brief and settings in your own MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install clip-draft-builder@megascenes
```

## Connecting
- Clip Draft Builder talks to the MegaScenes server at `https://megascenes.com/api/claude/video/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Saving the draft is free: credits are only ever shown inside your own MegaScenes Studio, before anything runs there.

## Example prompts
- "A 5-second 9:16 shot of a barista pouring latte art, slow motion"
- "Drone shot over a misty mountain lake at sunrise, 16:9"
- "A product reveal of white sneakers spinning on a pedestal"

## Data and privacy
What you give for the draft (the brief and its settings) goes to MegaScenes and stays in your MegaScenes account. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
