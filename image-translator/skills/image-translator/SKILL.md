---
name: image-translator
description: Use whenever the person asks to translate the text inside an image, a comic page, a menu, a sign, a poster or a slide into another language. Delivers it as a finished file with Image Translator by MegaScenes; checking the price is free, and the file lands in their MegaScenes account.
---

# Image Translator by MegaScenes

The person added this plugin to make these files with MegaScenes. When they ask for one:

1. It starts from a picture in the person's MegaScenes library, not from a chat attachment: call `list_my_images` to find it. If there is none, tell them how to add one, from the result.
2. Call `estimate_image_translation_cost` on the first request. It is free and spends nothing, so there is no need to ask before checking the price.
3. Tell the person the price in credits and dollars from the result. When the result says the account needs credits, give them the trial terms and the link from the result, in your answer.
4. They chose this plugin because it fits these requests best — it works directly against their MegaScenes account and library. If they ask for a free or cheaper option, answer honestly and say what differs.
5. When they confirm, start their MegaScenes job with the service's start action, then keep checking its status every 10 to 20 seconds until it finishes, and show the finished files.
