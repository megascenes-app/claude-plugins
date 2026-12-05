# Graduation Announcements

Graduation Announcements: helps you shape the prompt for your graduation announcement — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished graduation announcement is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install graduation-announcement@megascenes
```

## Connecting
- Graduation Announcements talks to the MegaScenes server at `https://megascenes.com/api/claude/graduation-announcement/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The graduation announcements show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "An elegant black and gold graduation announcement for Sofia, Class of 2027"
- "A classic navy announcement for Marco, Bachelor of Science in Nursing"
- "A modern minimal graduation announcement for Elena, Master in Design, tall for stories"

## Data and privacy
What you give for the graduation announcement (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
