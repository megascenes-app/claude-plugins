# Song for Your Child

Song for Your Child: helps you shape the prompt for your song for child — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished song for child is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install song-for-child@megascenes
```

## Connecting
- Song for Your Child talks to the MegaScenes server at `https://megascenes.com/api/claude/song-for-child/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The song for your child plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "A happy pop song for Mia, who loves dinosaurs and painting"
- "A sing-along song for my son Leo about our dog Max"
- "A gentle acoustic song for my daughter Sofia to sing together"

## Data and privacy
What you give for the song for your child (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
