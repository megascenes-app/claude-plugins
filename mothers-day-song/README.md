# Mother's Day Song Maker

Mother's Day Song Maker: helps you shape the prompt for your mothers day song — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished mothers day song is created in your MegaScenes account. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install mothers-day-song@megascenes
```

## Connecting
- Mother's Day Song Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/mothers-day-song/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The Mother's Day song plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Example prompts
- "An acoustic ballad for Mom about Sunday pancakes and her garden"
- "A soul song for Mama Rosa about the songs she sang to us"
- "A funny pop song for my mom about her endless voice messages"

## Data and privacy
What you give for the Mother's Day song (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
