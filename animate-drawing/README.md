# Animate a Drawing

Animate a Drawing: helps you shape the prompt for your animate drawing — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished animate drawing is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install animate-drawing@megascenes
```

## Connecting
- Animate a Drawing talks to the MegaScenes server at `https://megascenes.com/api/claude/animate-drawing/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "Animate the dragon drawing in my MegaScenes library so it flaps its wings and flies"
- "Make the sun in my latest drawing smile and the flowers sway"
- "Bring my little one's rocket drawing to life as it takes off"

## Data and privacy
What you give for the clip (the picture you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
