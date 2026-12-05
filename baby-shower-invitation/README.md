# Baby Shower Invitations

Baby Shower Invitations: helps you shape the prompt for your baby shower invitation — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished baby shower invitation is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install baby-shower-invitation@megascenes
```

## Connecting
- Baby Shower Invitations talks to the MegaScenes server at `https://megascenes.com/api/claude/baby-shower-invitation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The baby shower invitations show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A soft pastel clouds baby shower invitation for Giulia, Sunday at 3 pm"
- "A teddy bear baby shower invitation for Giulia & Marco"
- "A sage green floral invitation for Sara's baby shower, tall to send from my phone"

## Data and privacy
What you give for the baby shower invitation (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
