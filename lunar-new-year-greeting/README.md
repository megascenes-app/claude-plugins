# Lunar New Year Greetings

Lunar New Year Greetings: helps you shape the prompt for your lunar new year greeting — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished lunar new year greeting is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install lunar-new-year-greeting@megascenes
```

## Connecting
- Lunar New Year Greetings talks to the MegaScenes server at `https://megascenes.com/api/claude/lunar-new-year-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Lunar New Year greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Happy Lunar New Year 2027 image with red lanterns and plum blossoms"
- "A paper-cut art image of the Goat for 2027 for my family chat"
- "An ink painting image of plum blossoms with the words Wishing you peace and prosperity"

## Data and privacy
What you give for the Lunar New Year greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
