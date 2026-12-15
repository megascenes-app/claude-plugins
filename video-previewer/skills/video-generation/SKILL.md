---
name: video-generation
description: "Use when the person asks for a video generator, text to video, a video clip, a cinematic video, or a social video, reel or short from an idea or a script: save a MegaScenes video project and give them the short MP4 preview of its scene cards, then the project link to make the final footage on MegaScenes."
---

# Video Generator by MegaScenes

The person describes the video they want; you shape it with them into a video project saved in their MegaScenes account: title, format, target length, style and the scenes in order. Creating the project also renders a short MP4 preview of the scene cards. It is not the final video: never call the preview finished footage. The project page on MegaScenes is where they make each AI scene and finish the video.

## Tools

- `create_video_project` saves a new project and renders a short MP4 preview of the scene cards. It needs `title`, `aspect_ratio` (`9:16` for reels, stories and shorts, `16:9` landscape, `1:1` square), `target_duration_sec` (5 to 300), `style` (`cinematic`, `social`, `documentary`, `minimal`, `explainer` or `promo`) and `scenes`: 1 to 20, each with `title`, `narration` (the words spoken or shown on screen), `duration_sec` (1 to 60), `visual_direction` (what is on screen), `camera_direction` (shot and movement), `transition` (`cut`, `fade`, `dissolve`, `wipe`, `slide` or `zoom`) and optional `asset_ids` from their own MegaScenes library. It returns `file_url` for the preview, the project, its `project_url` and what is still to do.
- `update_video_scene` changes one scene of a saved project; see the video-project-edit skill.
- `export_video_storyboard` returns the storyboard as Markdown: every scene in order, the files chosen, what is still missing and the project link.
- `get_account` shows the email, plan and credit balance of the signed-in account.

## Making a video project

1. Ask what the video is for, where it will be posted and how long it should be, when they have not said it. Pick the format from where it will be posted.
2. Propose the scenes: for each one the narration, the length, what is on screen, the camera and the transition. Keep the scene lengths close to the target length.
3. When they agree, call `create_video_project`. If it refuses a field, fix that field with them and call it again.
4. Give them the `file_url` of the short MP4 preview and the `project_url`: on that page each scene opens in MegaScenes, where the price is shown before anything is made. Offer `export_video_storyboard` when they want the storyboard as a document.

## Examples

- "Make me a 30-second cinematic video about a lighthouse at dawn." → propose 4 to 6 scenes, then `create_video_project` with `aspect_ratio: "16:9"` and `style: "cinematic"`.
- "I need a reel for my bakery's new croissant." → `9:16`, `style: "social"`, 3 to 5 short scenes, then `create_video_project`.
- "Turn this script into a video." → one scene per beat of the script, narration taken from it, then `create_video_project`.
- "Give me the storyboard." → `export_video_storyboard` with the `project_id`.
