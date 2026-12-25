let deferredPrompt = null;

const installBtn = document.getElementById("installBtn");
const testBtn = document.getElementById("testBtn");
const message = document.getElementById("message");

// نصب برنامه

window.addEventListener("beforeinstallprompt", (event) => {

event.preventDefault();

deferredPrompt = event;

installBtn.hidden = false;

});

installBtn.addEventListener("click", async () => {

if (!deferredPrompt) {
    return;
}

deferredPrompt.prompt();

const result = await deferredPrompt.userChoice;

if (result.outcome === "accepted") {
    installBtn.hidden = true;
}

deferredPrompt = null;

});

// تشخیص نصب برنامه

window.addEventListener("appinstalled", () => {

installBtn.hidden = true;

message.textContent = "ZYNORA نصب شد! 🚀";

});

// تست برنامه

testBtn.addEventListener("click", () => {

message.textContent =
    "ZYNORA با موفقیت اجرا شد! 🎮";

});

// ثبت Service Worker

if ("serviceWorker" in navigator) {

window.addEventListener("load", async () => {

    try {

        await navigator.serviceWorker.register("./sw.js", {
            scope: "./"
        });

        console.log("ZYNORA Service Worker Registered");

    } catch (error) {

        console.error("Service Worker Error:", error);

    }

});

}
