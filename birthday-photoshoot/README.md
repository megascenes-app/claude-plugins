# Birthday Photoshoot

Birthday Photoshoot: helps you shape the prompt for your birthday photoshoot — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished birthday photoshoot is created in your MegaScenes account. Not for sexual or adult content.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install birthday-photoshoot@megascenes
```

## Connecting
- Birthday Photoshoot talks to the MegaScenes server at `https://megascenes.com/api/claude/birthday-photoshoot/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The birthday photos show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a birthday photo of me with gold balloons and confetti from my latest MegaScenes selfie"
- "Put me in front of a pink glam birthday backdrop in a sparkly dress"
- "Create a candid photo of me blowing out the candles on a cake"

## Data and privacy
What you give for the birthday photo (the picture you pick from your library and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
