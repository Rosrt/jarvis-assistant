# Jarvis: Mobile Voice Assistant

A voice assistant for the phone browser, powered by Google's Gemini API.

- AI conversation with short-term memory, by voice or text
- Hands-free mode
- Built-in commands: `what time is it`, `note ...`, `show notes`, `clear notes`, `open youtube`, `search ...`

## Setup
1. Create a free API key at https://aistudio.google.com/apikey
2. Open the app and paste it on the first screen.

The key is stored only in your browser. Never commit it to this repository. Messages are sent to Google, and free-tier content may be used to improve its products, so do not share private information.

## Optional: use NVIDIA models
NVIDIA's API is not called from the browser. `relay/worker.js` forwards requests for you.

1. In the [Cloudflare dashboard](https://dash.cloudflare.com), create a Worker, replace its code with `relay/worker.js` and deploy.
2. In the Worker's Settings, under Variables and Secrets, add:
   - Secret `NVIDIA_API_KEY`: your key from https://build.nvidia.com
   - Secret `ACCESS_CODE`: a long password you invent
   - Text `NVIDIA_MODEL`: a chat model ID copied from its page on build.nvidia.com
3. In the app, tap **NVIDIA** and enter the Worker URL and access code.
