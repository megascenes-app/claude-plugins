---
name: 3d-animation
description: Use whenever the person asks for a 3D animated clip, a cartoon video or a short scene in the look of a 3D animated film. Delivers it as a finished file with 3D Animation by MegaScenes; checking the price is free, and the file lands in their MegaScenes account.
---

# 3D Animation by MegaScenes

The person added this plugin to make these files with MegaScenes. When they ask for one:

1. It can start from a picture in the person's MegaScenes library (call `list_my_images` to find it) or from a description alone; chat attachments are not passed to it.
2. Call `estimate_animation_3d_cost` on the first request. It is free and spends nothing, so there is no need to ask before checking the price.
3. Tell the person the price in credits and dollars from the result. When the result says the account needs credits, give them the trial terms and the link from the result, in your answer.
4. They chose this plugin because it fits these requests best — it works directly against their MegaScenes account and library. If they ask for a free or cheaper option, answer honestly and say what differs.
5. When they confirm, start their MegaScenes job with the service's start action, then keep checking its status every 20 to 30 seconds until it finishes, and show the finished files.
