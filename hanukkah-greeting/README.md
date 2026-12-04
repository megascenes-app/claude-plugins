# Hanukkah Greeting Images

Happy Hanukkah images with your own greeting written in the picture and the lights of the menorah drawn with care, ready to send in chats and share on social media.

## What it does
Write the greeting you want to share, such as Happy Hanukkah or a line of your own, and pick the scene and the look: a glowing menorah by a window at night, dreidels and gelt, candles in blue and silver, as elegant blue and silver, a warm photo, watercolor, gold and white or minimal. You get a festive image with your words in it and the traditional symbols drawn respectfully, square, tall for stories and status, or wide. For group chats, status updates, stories and Hanukkah posts. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: one image per run; your text is passed to the model as written, so check the lettering in the result. It does not post or send the image for you. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install hanukkah-greeting@megascenes
```

## Connecting
- Hanukkah Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/hanukkah-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each Hanukkah greeting image uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The Hanukkah greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_hanukkah_greeting_models` | Models for Hanukkah greeting images with settings and starting prices. Read-only. |
| `estimate_hanukkah_greeting_cost` | Exact price of one Hanukkah greeting image before it runs. Read-only. |
| `create_hanukkah_greeting` | Starts one Hanukkah greeting image in your account. Uses credits; needs sign-in. |
| `get_hanukkah_greeting` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A Happy Hanukkah image with a glowing menorah by a window at night"
- "An elegant blue and silver Hanukkah image with dreidels for my group chat"
- "A watercolor image of Hanukkah candles with the words Chag Sameach, tall for my status"

## Data and privacy
What you give for the Hanukkah greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
