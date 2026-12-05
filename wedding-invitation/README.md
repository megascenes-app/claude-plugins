# Wedding Invitations

Wedding Invitations: helps you shape the prompt for your wedding invitation — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished wedding invitation is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install wedding-invitation@megascenes
```

## Connecting
- Wedding Invitations talks to the MegaScenes server at `https://megascenes.com/api/claude/wedding-invitation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The wedding invitations show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "An elegant floral wedding invitation for Giulia & Marco, 14 June 2027, Villa Rosa"
- "A minimal save the date for Sara and Tom, September 2027"
- "A rustic thank-you card from Anna and Luca"

## Data and privacy
What you give for the wedding invitation (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
