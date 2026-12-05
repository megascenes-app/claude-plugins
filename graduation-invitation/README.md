# Graduation Invitations

Graduation Invitations: helps you shape the prompt for your graduation invitation — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished graduation invitation is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install graduation-invitation@megascenes
```

## Connecting
- Graduation Invitations talks to the MegaScenes server at `https://megascenes.com/api/claude/graduation-invitation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The graduation invitations show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A black and gold graduation party invitation for Sofia, Class of 2027"
- "A navy and white invitation for Marco's graduation party, Saturday at 6 pm"
- "A confetti and caps invitation for Elena's Master in Design celebration"

## Data and privacy
What you give for the graduation invitation (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
