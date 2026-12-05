# Book Cover Maker

Book Cover Maker: helps you shape the prompt for your book cover maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished book cover maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install book-cover-maker@megascenes
```

## Connecting
- Book Cover Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/book-cover/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The book covers show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A thriller cover for 'The Silent Harbor' by J. Moreau"
- "A fantasy cover with a dragon over a castle, title 'Emberfall'"
- "A clean self-help cover for 'Small Wins Daily'"

## Data and privacy
What you give for the book cover (the title, the author, the genre and the imagery) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
