# Birthday Printables

Birthday Printables: helps you shape the prompt for your birthday printables — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished birthday printables is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install birthday-printables@megascenes
```

## Connecting
- Birthday Printables talks to the MegaScenes server at `https://megascenes.com/api/claude/birthday-printables/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The birthday printables show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A sheet of 12 cupcake toppers in a jungle safari theme"
- "Food labels for Popcorn, Lemonade and Cake in pastel rainbow"
- "A welcome sign for a black and gold birthday party"

## Data and privacy
What you give for the birthday printable (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
