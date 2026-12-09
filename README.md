# Jellyfin Home Link

A static GitHub Pages password form that opens a local Jellyfin server. The browser decrypts the saved destination with PBKDF2-SHA-256 and AES-256-GCM. The password stays in the browser. The destination requires a connection to the home network, and Jellyfin asks each viewer to sign in separately.

## Update the destination

Run `node scripts/seal.mjs <jellyfin-http-url> <private-password-file>` from the repository root. Keep the password file outside the repository. The command creates a new password if that file does not exist. Deploy `docs/` from `main` and verify the link on the home network. To rotate the password, use a new private password file and deploy the newly encrypted destination. Previously opened or saved destinations remain usable through the usual Jellyfin login.

The published page includes browser modules and the MIT license from `@chenglou/pretext` 1.0.0. GitHub Pages serves `docs/` directly.
