# Christmas Letter from Santa

Christmas Letter from Santa: helps you shape the prompt for your santa letter — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished santa letter is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install santa-letter@megascenes
```

## Connecting
- Christmas Letter from Santa talks to the MegaScenes server at `https://megascenes.com/api/claude/santa-letter/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Santa letters show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A letter from Santa for Leo, who helped at home and learned to ride a bike this year"
- "A letter from Santa for Mia, thanking her for being kind to her new friend"
- "A letter from Santa for two siblings, Sam and Lucy, who shared their toys"

## Data and privacy
What you give for the Santa letter (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
