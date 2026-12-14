# Project

Provide an installable GitHub Pages app with one password form that opens a single configured local Jellyfin address. Use the profile illustration's head as the app icon. Keep the password and plaintext destination outside tracked files. Jellyfin owns account authentication.

Use a dedicated install page with the same app manifest so a remembered browser can stay on the page while confirming installation. A browser without an in-page install prompt gets browser-menu instructions. The installed app starts at the main launcher.

## Launch latency goal

Open Jellyfin Web as soon as possible after the first valid password and go straight to the player on later launches on the remembered device. The remembered launch should require no link-data fetch and no extra redirect at the Jellyfin server. Qualify the live site and the cached launch path, then verify timing on the owner's phone on home Wi-Fi.

If a validated navigation stays on the launcher, offer an immediate link to open Jellyfin in a new tab. Qualify phone reachability with Jellyfin's health endpoint before diagnosing playback.
