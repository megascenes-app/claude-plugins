# Father's Day Greeting Images

Happy Father's Day images with your own words written in the picture, ready to send to your dad or share on social media.

## What it does
Write the greeting you want to send, such as Happy Father's Day Dad or a line of your own, and pick the scene and the look: a lake at sunrise with a fishing rod, a backyard barbecue, a wood workshop, a mountain trail, as vintage, photo, bold modern, watercolor or cartoon. You get an image with your words in it, square, tall for stories and status, or wide. For family chats, status updates, stories and Father's Day posts. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: one image per run; your text is passed to the model as written, so check the lettering in the result. It does not post or send the image for you. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install fathers-day-greeting@megascenes
```

## Connecting
- Father's Day Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/fathers-day-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each Father's Day greeting image uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The Father's Day greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_fathers_day_greeting_models` | Models for Father's Day greeting images with settings and starting prices. Read-only. |
| `estimate_fathers_day_greeting_cost` | Exact price of one Father's Day greeting image before it runs. Read-only. |
| `create_fathers_day_greeting` | Starts one Father's Day greeting image in your account. Uses credits; needs sign-in. |
| `get_fathers_day_greeting` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A Happy Father's Day image with a lake at sunrise and the words Happy Father's Day Dad"
- "A bold modern Father's Day image with a backyard barbecue for my family chat"
- "A vintage image of a wood workshop with the words Best dad ever, tall for my status"

## Data and privacy
What you give for the Father's Day greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
