# Passport & ID Photo

Passport & ID Photo makes a passport or ID photo from a photo that is already in your MegaScenes library. The background is replaced with plain white or light grey, and the photo is cropped and sized so the head fits the format you choose, at 300 dpi: US 2x2 in, EU/UK/Italy 35x45 mm, Canada 50x70 mm, India 51x51 mm, China 33x48 mm, Japan 35x45 mm or Australia 35x45 mm. It can also lay out a 4x6 in or 10x15 cm print sheet with as many copies as fit. The face is only scaled and placed: it is not retouched, smoothed or changed.

It also lists the files in your library and shows your account email, plan and balance.

Requires a MegaScenes account; Claude asks you to sign in the first time. Claude tells you the price before every run, and nothing runs until you say yes. A run that fails is refunded.

## What it does
- `list_my_images` lists the photos in their library, newest first, each with its `asset_id` and a link. When the library is empty it returns the page where they can upload one.
- `estimate_passport_photo_cost` gives the price of one passport photo, print sheet included. It changes nothing.
- `create_passport_photo` starts the photo from one picture (`asset_id`) in a `format` (`us`, `eu_uk_it`, `canada`, `india`, `china`, `japan`, `australia`), with `expected_credits` set to the price from the estimate. Optional: `background` (`white` or `light_gray`), `print_sheet` (`4x6in` or `10x15cm`) and `zoom` (0.8 to 1.25, the head's size in the frame). Nothing runs at a different price.
- `get_passport_photo` returns the state of a photo; when it is done, the `file_url` of the photo and the `sheet_url` of the print sheet, in their library. A failed run is refunded.
- `adjust_passport_photo` frames a finished photo again from the same cut-out, at no charge: another `zoom`, `format`, `background` or `print_sheet`. The new files are saved in their library.
- `get_account` shows the email, plan and balance of the signed-in account.

## What you can ask

- "Make a US passport photo from my latest selfie, with a 4x6 print sheet."
- "I need a 35x45 photo for my Italian ID card on light grey."
- "The head is a bit small, make it bigger."

## Limitations
Start from a well-lit, front-facing photo with a neutral expression and the whole head in the picture: the plugin does not change the face, the pose or the light, so the photo must already meet those rules. The head size is set from the outline of the person and can need a small `zoom` adjustment; check the result against the official requirements before printing. A small or blurry source prints soft. One photo per run, already in your MegaScenes library; attachments from the chat are not passed to the plugin.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install passport-photo@megascenes
```

## Connecting
- Passport & ID Photo talks to the MegaScenes server at `https://megascenes.com/api/claude/passport-photo/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in or create an account (OAuth with PKCE). Then you come straight back to the chat.

## Data and privacy
The photo you pick goes to MegaScenes and to the provider that cuts out the background; the passport photo and print sheet are saved in your MegaScenes library. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
