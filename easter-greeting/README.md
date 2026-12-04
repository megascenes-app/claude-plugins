# Easter Greeting Images

Happy Easter images with your own greeting written in the picture, religious or not, ready to send in chats and share on social media.

## What it does
Write the greeting you want to share, such as Happy Easter 2027 or a line of your own, and pick the scene and the look: painted eggs in a basket, a bunny in a spring meadow, white lilies at sunrise, as pastel watercolor, photo, cute cartoon, elegant or a vintage postcard. You get a festive image with your words in it and its symbols drawn respectfully, square, tall for stories and status, or wide. For group chats, status updates, stories and Easter posts. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: one image per run; your text is passed to the model as written, so check the lettering in the result. It does not post or send the image for you. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install easter-greeting@megascenes
```

## Connecting
- Easter Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/easter-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each Easter greeting image uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The Easter greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_easter_greeting_models` | Models for Easter greeting images with settings and starting prices. Read-only. |
| `estimate_easter_greeting_cost` | Exact price of one Easter greeting image before it runs. Read-only. |
| `create_easter_greeting` | Starts one Easter greeting image in your account. Uses credits; needs sign-in. |
| `get_easter_greeting` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A Happy Easter image with painted eggs in a basket for my family group chat"
- "A cute cartoon bunny in a spring meadow with the words Happy Easter 2027"
- "An elegant image of white lilies at sunrise with the words Peace and joy this Easter"

## Data and privacy
What you give for the Easter greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
