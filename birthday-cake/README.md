# Birthday Cake Designer

Birthday Cake Designer: helps you shape the prompt for your birthday cake — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished birthday cake is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install birthday-cake@megascenes
```

## Connecting
- Birthday Cake Designer talks to the MegaScenes server at `https://megascenes.com/api/claude/birthday-cake/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The birthday cake designs show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A two-tier lemon birthday cake with pressed flowers"
- "A chocolate drip cake with gold balloons and the words Happy Birthday Anna"
- "An outer space birthday cake with planets and stars"

## Data and privacy
What you give for the birthday cake design (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
