---
name: passport-photo
description: "Use when the person wants this for their own files in MegaScenes: makes a passport or ID photo from a photo in your MegaScenes library, with a plain white or light grey background, cropped and sized to the US, EU/UK/Italy, Canada, India, China, Japan or Australia format at 300 dpi, plus an optional 4x6 in or 10x15 cm print sheet. The face is not retouched. Also for listing their files and checking their account."
---

# Passport & ID Photo by MegaScenes

This plugin works only with files that are already in the person's MegaScenes library. Its tools are `list_my_images`, `estimate_passport_photo_cost`, `create_passport_photo`, `get_passport_photo`, `adjust_passport_photo`, `get_account`.

## Tools

- `list_my_images` lists the photos in their library, newest first, each with its `asset_id` and a link. When the library is empty it returns the page where they can upload one.
- `estimate_passport_photo_cost` gives the price of one passport photo, print sheet included. It changes nothing.
- `create_passport_photo` starts the photo from one picture (`asset_id`) in a `format` (`us`, `eu_uk_it`, `canada`, `india`, `china`, `japan`, `australia`), with `expected_credits` set to the price from the estimate. Optional: `background` (`white` or `light_gray`), `print_sheet` (`4x6in` or `10x15cm`) and `zoom` (0.8 to 1.25, the head's size in the frame). Nothing runs at a different price.
- `get_passport_photo` returns the state of a photo; when it is done, the `file_url` of the photo and the `sheet_url` of the print sheet, in their library. A failed run is refunded.
- `adjust_passport_photo` frames a finished photo again from the same cut-out, at no charge: another `zoom`, `format`, `background` or `print_sheet`. The new files are saved in their library.
- `get_account` shows the email, plan and balance of the signed-in account.

## Steps

1. Call `list_my_images` and agree on the photo and the country or document with the person.
2. Call `estimate_passport_photo_cost` and tell them the price from the result. When the result says the balance is not enough, give them the terms and the link from that result.
3. When they say yes, call `create_passport_photo` with that price in `expected_credits`, and `print_sheet` if they want to print it.
4. Call `get_passport_photo` every 10 to 20 seconds until it is done, then give them the links and ask them to check the head size against the document's rules.
5. If the head looks too big or too small, call `adjust_passport_photo` with `zoom` below or above 1: it costs nothing.

Only start a run the person asked for, at the price you told them. If a result says the file does not fit (too long, no sound, not theirs), tell them what it says.

## Examples

- "Make a US passport photo from my latest selfie, with a 4x6 print sheet." → `create_passport_photo` with `format: "us"` and `print_sheet: "4x6in"`.
- "I need a 35x45 photo for my Italian ID card on light grey." → `format: "eu_uk_it"`, `background: "light_gray"`.
- "The head is a bit small, make it bigger." → `adjust_passport_photo` with `zoom: 1.1`.
