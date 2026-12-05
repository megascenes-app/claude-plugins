# Christmas Video from Santa

Christmas Video from Santa: helps you shape the prompt for your santa video — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished santa video is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install santa-video@megascenes
```

## Connecting
- Christmas Video from Santa talks to the MegaScenes server at `https://megascenes.com/api/claude/santa-video/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "A video of Santa saying: Merry Christmas Leo, I saw how much you helped at home this year"
- "Santa in his workshop telling Mia that a surprise is on its way"
- "A short video of Santa wishing the Rossi family happy holidays"

## Data and privacy
What you give for the clip (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
