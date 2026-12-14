# Verification

- Check browser and Node module syntax. Confirm the private password file has owner-only access and Git tracks only the encrypted destination.
- Check that the generated password decrypts the configured address and a wrong password fails. Open the form in a browser and confirm keyboard submission, state announcements, and readable layout at 320 CSS pixels and desktop width.
- Confirm the deployed URL serves the committed assets over HTTPS. On the home network, open the decrypted destination and confirm it is Jellyfin.
- Confirm the manifest resolves the app scope and launch URL under the project Pages path. Check the icon sizes and Apple touch icon. Verify the service worker caches the page shell and the link data is fetched with a timeout on first unlock. Check a rotated password in a fresh session and verify the preceding password fails.
- Verify a wrong password cannot create a remembered launch. Unlock with a valid password and reopen the same app while the encrypted link is unavailable. Verify it reaches the local destination. Verify the reset URL clears the saved address.
- Delay the local server navigation and verify that the launcher shows a keyboard-accessible link to open Jellyfin in a new tab after a valid unlock and on a remembered launch.
- Open the dedicated install page with a remembered address. Verify that it stays open, offers browser-menu instructions, and references the same manifest and app icon as the launcher. In a browser that offers an install prompt, check that the install button opens the prompt and the app opens at the main launcher.
