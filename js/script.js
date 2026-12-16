
// GET HTML ELEMENTS

const fullscreenButton = document.getElementById("fullscreenButton");
const rotateButton = document.getElementById("rotateButton");
const exitButton = document.getElementById("exitButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const mainMenu = document.getElementById("mainMenu");
const gameScene = document.getElementById("gameScene");

const statusMessage = document.getElementById("statusMessage");
const startGameButton = document.getElementById("startGameButton");

let fullscreenReady = false;
let rotationReady = false;


// CHECK IF THE WELCOME SCREEN IS COMPLETE

function checkReady() {
    if (fullscreenReady && rotationReady) {
        welcomeScreen.classList.add("hidden");
        mainMenu.classList.remove("hidden");
    }
}


// ENTER FULLSCREEN

fullscreenButton.addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        }

        fullscreenReady = true;

        fullscreenButton.querySelector("strong").textContent =
            "Fullscreen enabled ✓";

        statusMessage.textContent =
            "Fullscreen enabled! Now rotate your screen.";

        checkReady();

    } catch (error) {
        statusMessage.textContent =
            "Fullscreen could not be activated. Try Chrome.";
        console.error("Fullscreen error:", error);
    }
});


// ROTATE TO LANDSCAPE

rotateButton.addEventListener("click", async () => {
    if (!fullscreenReady || !document.fullscreenElement) {
        statusMessage.textContent =
            "Please enter fullscreen first!";
        return;
    }

    try {
        if (!screen.orientation?.lock) {
            throw new Error("Rotation locking is not supported.");
        }

        await screen.orientation.lock("landscape");

        rotationReady = true;

        rotateButton.querySelector("strong").textContent =
            "Landscape enabled ✓";

        statusMessage.textContent =
            "Everything is ready! Welcome!";

        checkReady();

    } catch (error) {
        statusMessage.textContent =
            "Could not lock rotation. Please enable automatic rotation and turn your phone sideways.";

        console.error("Rotation error:", error);
    }
});


// START GAME

startGameButton.addEventListener("click", () => {
    mainMenu.classList.add("hidden");
    gameScene.classList.remove("hidden");
});
// RETURN TO MAIN MENU
const gameExitButton = document.getElementById("gameExitButton");

gameExitButton.addEventListener("click", () => {
    gameScene.classList.add("hidden");
    mainMenu.classList.remove("hidden");
});

// EXIT GAME

exitButton.addEventListener("click", async () => {
    try {
        if (screen.orientation?.unlock) {
            screen.orientation.unlock();
        }

        if (document.fullscreenElement) {
            await document.exitFullscreen();
        }

    } catch (error) {
        console.error("Exit error:", error);
    }

    fullscreenReady = false;
    rotationReady = false;

    gameScene.classList.add("hidden");
    mainMenu.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    fullscreenButton.querySelector("strong").textContent =
        "Enter fullscreen";

    rotateButton.querySelector("strong").textContent =
        "Rotate screen";

    statusMessage.textContent =
        "Complete both steps to continue.";
});
