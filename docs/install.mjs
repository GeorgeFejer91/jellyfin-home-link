import { measureAction } from "./measure-action.mjs";

if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) {
  // Some browser shortcuts open the page used to install the app.
  location.replace("./");
} else {
  const action = document.querySelector("#install-action");
  const button = action.querySelector("button");
  const status = document.querySelector("#status");
  const launcher = document.querySelector(".launcher-link");

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    action.hidden = false;
    measureAction(button);
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        await event.prompt();
      } catch {
        status.textContent = "Use your browser’s menu to install Jellyfin Home.";
      } finally {
        if (document.activeElement === button) launcher.focus();
        action.hidden = true;
      }
    }, { once: true });
  }, { once: true });

  window.addEventListener("appinstalled", () => {
    if (document.activeElement === button) launcher.focus();
    action.hidden = true;
    status.textContent = "Jellyfin Home is installed. Open it from your apps.";
  }, { once: true });

  navigator.serviceWorker?.register("./sw.js", { updateViaCache: "none" })
    .catch((error) => console.warn("The app could not cache its sign-in page.", error));
}
