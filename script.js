let deferredPrompt;

const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (event) => {
event.preventDefault();

deferredPrompt = event;
installBtn.hidden = false;

});

installBtn.addEventListener("click", async () => {
if (!deferredPrompt) return;

deferredPrompt.prompt();

const result = await deferredPrompt.userChoice;

if (result.outcome === "accepted") {
    installBtn.hidden = true;
}

deferredPrompt = null;

});

window.addEventListener("appinstalled", () => {
installBtn.hidden = true;
});

function showMessage() {
document.getElementById("message").textContent =
"برنامه با موفقیت اجرا شد! 🚀";
}

if ("serviceWorker" in navigator) {
window.addEventListener("load", () => {
navigator.serviceWorker.register("./sw.js")
.then(() => console.log("PWA Ready"))
.catch(error => console.error("SW Error:", error));
});
}
