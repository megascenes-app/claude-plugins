# Invitation Maker

Invitation Maker: helps you shape the prompt for your invitation maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished invitation maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install invitation-maker@megascenes
```

## Connecting
- Invitation Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/invitation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The invitations show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "An elegant floral wedding invitation for Anna & Luca, June 12, Villa Rosa"
- "A playful 30th birthday party invitation"
- "A baby shower invitation in soft blue, Saturday at 3 pm"

## Data and privacy
What you give for the invitation (the occasion, the main line, the details and the style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
