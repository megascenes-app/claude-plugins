# Baby Shower Invitations

Baby shower invitations with the parent-to-be's name, the date, the time and the place on them, in the theme you choose.

## What it does
Give who the shower is for and the party details you want printed, and pick a theme: soft pastel clouds, teddy bears, sage green florals, oh baby balloons, a gender reveal. You get an invitation with your words set in the design, portrait to print, tall to send from your phone, or square. Give only the words you want printed on the invitation: no guest list or contact details are needed. For parents-to-be, friends and family hosting a baby shower or a sprinkle. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: designs as image files; your text is passed to the model as written, so check the lettering in the result. It does not send the invitations, keep guest lists or track replies. Themes are original, not characters or brands owned by others. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install baby-shower-invitation@megascenes
```

## Connecting
- Baby Shower Invitations talks to the MegaScenes server at `https://megascenes.com/api/claude/baby-shower-invitation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each baby shower invitation uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The baby shower invitations show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_baby_shower_invitation_models` | Models for baby shower invitations with settings and starting prices. Read-only. |
| `estimate_baby_shower_invitation_cost` | Exact price of one baby shower invitation before it runs. Read-only. |
| `create_baby_shower_invitation` | Starts one baby shower invitation in your account. Uses credits; needs sign-in. |
| `get_baby_shower_invitation` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A soft pastel clouds baby shower invitation for Giulia, Sunday at 3 pm"
- "A teddy bear baby shower invitation for Giulia & Marco"
- "A sage green floral invitation for Sara's baby shower, tall to send from my phone"

## Data and privacy
What you give for the baby shower invitation (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
