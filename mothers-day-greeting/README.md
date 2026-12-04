# Mother's Day Greeting Images

Happy Mother's Day images with your own words written in the picture, ready to send to your mom or share on social media.

## What it does
Write the greeting you want to send, such as Happy Mother's Day Mom or a line of your own, and pick the scene and the look: a bouquet of peonies, breakfast in bed with flowers, a garden in bloom, soft watercolor hearts, as soft watercolor, elegant gold, photo, pastel or cute cartoon. You get an image with your words in it, square, tall for stories and status, or wide. For family chats, status updates, stories and Mother's Day posts. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: one image per run; your text is passed to the model as written, so check the lettering in the result. It does not post or send the image for you. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install mothers-day-greeting@megascenes
```

## Connecting
- Mother's Day Greeting Images talks to the MegaScenes server at `https://megascenes.com/api/claude/mothers-day-greeting/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each Mother's Day greeting image uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The Mother's Day greeting images show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_mothers_day_greeting_models` | Models for Mother's Day greeting images with settings and starting prices. Read-only. |
| `estimate_mothers_day_greeting_cost` | Exact price of one Mother's Day greeting image before it runs. Read-only. |
| `create_mothers_day_greeting` | Starts one Mother's Day greeting image in your account. Uses credits; needs sign-in. |
| `get_mothers_day_greeting` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A Happy Mother's Day image with a bouquet of pink peonies and the words Happy Mother's Day Mom"
- "An elegant gold Mother's Day image with a garden in bloom for my family chat"
- "A pastel image of breakfast in bed with flowers, tall for my status"

## Data and privacy
What you give for the Mother's Day greeting image (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
