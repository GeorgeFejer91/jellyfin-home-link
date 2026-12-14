# Jellyfin Home Link

A static GitHub Pages password form that opens a local Jellyfin server. The browser decrypts the saved destination with PBKDF2-SHA-256 and AES-256-GCM. The password stays in the browser. The destination requires a connection to the home network, and Jellyfin asks each viewer to sign in separately.

## Install Jellyfin Home

Open the install page in your browser and choose **Install app** if shown. You can also use your browser’s menu. The install page stays open even when the browser remembers your Jellyfin address. [Install Jellyfin Home](https://georgefejer91.github.io/jellyfin-home-link/install.html)

- **Windows.** In Chrome or Edge, use the address bar’s install icon. [Chrome Help](https://support.google.com/chrome/answer/9658361) · [Microsoft Support](https://support.microsoft.com/en-us/edge/apps-and-widgets-that-depend-on-microsoft-edge)
- **Android.** In Chrome, open the menu and choose **Install and create shortcut → Install**. [Chrome Help](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid)
- **iPhone or iPad.** In Safari, use **Share → Add to Home Screen**, turn on **Open as Web App** when shown, then tap **Add**. [Apple Support](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/27/ios/27)

Enter the link password once with **Open automatically on this device** selected. The app remembers the Jellyfin address on that device and opens the web player directly on later launches. Connect to your home Wi-Fi each time. The first unlock needs an internet connection. If you want to enter the link password again or the server address changes, reset the remembered address in the same browser. [Reset Jellyfin Home](https://georgefejer91.github.io/jellyfin-home-link/?unlock=1)

If the launcher stays on **Opening Jellyfin…**, tap **Open Jellyfin in a new tab** to retry from your home Wi-Fi.

## Update the destination

Run `node scripts/seal.mjs <jellyfin-http-url> <private-password-file>` from the repository root. Keep the password file outside the repository. The command creates a strong random password if that file does not exist, or reads the existing one-line password. Deploy `docs/` from `main` and verify the link on the home network. Use a new private password file and deploy the newly encrypted destination to rotate the password. Jellyfin continues to manage access to the local server.

The published page includes browser modules and the MIT license from `@chenglou/pretext` 1.0.0. GitHub Pages serves `docs/` directly.
