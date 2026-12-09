# Decisions

Use authenticated encryption for the local destination and generate a separate link password on the operator's PC. Serve the static form from `docs/` with no password submission endpoint. The web server retains its own access rules.

The installable app caches its form shell. The encrypted destination is fetched on every attempt so an already-open form gets the latest password rotation. The app leads to the same local Jellyfin server in installed and browser modes.

The icon uses the illustrated head from [George Fejer's profile](https://www.georgefejer.com/) as the reference. The built-in image generation request was to isolate the left-facing head, preserve the inked likeness, remove the body and original frame, and center the head inside the safe area of a square golden parchment icon with no text or symbols. The packaged sizes share the same artwork.
