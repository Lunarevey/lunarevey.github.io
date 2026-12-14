
const rotateButton = document.getElementById("rotateButton");
const fullscreenButton = document.getElementById("fullscreenButton");
const statusMessage = document.getElementById("statusMessage");

// FULLSCREEN

fullscreenButton.addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        statusMessage.textContent =
            "Fullscreen is not supported by this browser.";
    }
});

// Update the fullscreen button

document.addEventListener("fullscreenchange", () => {
    fullscreenButton.querySelector("strong").textContent =
        document.fullscreenElement
            ? "Exit fullscreen"
            : "Enter fullscreen";
});

// SCREEN ROTATION

rotateButton.addEventListener("click", async () => {
    if (!screen.orientation?.lock) {
        statusMessage.textContent =
            "Your browser does not support screen rotation locking.";
        return;
    }

    const current = screen.orientation.type;

    const nextOrientation = current.startsWith("landscape")
        ? "portrait"
        : "landscape";

    try {
        await screen.orientation.lock(nextOrientation);

        statusMessage.textContent =
            "Screen orientation changed successfully!";
    } catch (error) {
        statusMessage.textContent =
            "Please enter fullscreen first, then try rotating again. Your browser may restrict screen rotation.";
    }
});
