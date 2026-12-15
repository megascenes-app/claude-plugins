# Video Generator by MegaScenes

Plans a video with you as a structured project in your MegaScenes account, edits it scene by scene and exports the storyboard. You then make the scenes and finish the video on MegaScenes, from the project page.

## What it does

- **create_video_project**: saves a video project with title, format (9:16, 16:9 or 1:1), target length (5 to 300 seconds), style and 1 to 20 scenes. Each scene has its narration or on-screen text, length, visual direction, camera direction, transition and, optionally, files from your MegaScenes library. Returns the project link.
- **update_video_scene**: changes one scene (any of its fields) or moves it to another place in the order; the other scenes stay as they are.
- **export_video_storyboard**: returns the storyboard as Markdown, with every scene, the files chosen, what is still missing and the project link.
- **get_account**: your email, plan and credit balance.

These calls save and edit the plan. They do not produce a video file and they do not spend credits. On the project page each scene opens in MegaScenes, where the price is shown before anything is made.

## Connect

The plugin connects to `https://megascenes.com/api/claude/video-generator/mcp`. You sign in to MegaScenes (or create an account) the first time Claude uses it.

## Data

Projects are stored in your MegaScenes account and can be opened only by you. Files are used only when you choose them from your own library.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
