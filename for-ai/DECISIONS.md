# Decisions

Use authenticated encryption for the local destination and generate a separate link password on the operator's PC. Serve the static form from `docs/` with no password submission endpoint. The web server retains its own access rules.

The installable app loads its form from cache. On an unrecognized device, it starts fetching the encrypted destination as soon as the form loads and enforces a four-second deadline. A successful unlock can remember the local address on that device. Later launches go straight to the Jellyfin web entry point. The reset URL clears the remembered address. Jellyfin continues to manage account sign-in.

The icon uses the illustrated head from [George Fejer's profile](https://www.georgefejer.com/) as the reference. The built-in image generation request was to isolate the left-facing head, preserve the inked likeness, remove the body and original frame, and center the head inside the safe area of a square golden parchment icon with no text or symbols. The packaged sizes share the same artwork.
