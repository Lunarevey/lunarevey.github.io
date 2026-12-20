
/* GET HTML ELEMENTS */

const fullscreenButton = document.getElementById("fullscreenButton");
const rotateButton = document.getElementById("rotateButton");
const exitButton = document.getElementById("exitButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const mainMenu = document.getElementById("mainMenu");
const gameScene = document.getElementById("gameScene");

const statusMessage = document.getElementById("statusMessage");
const startGameButton = document.getElementById("startGameButton");
const gameExitButton = document.getElementById("gameExitButton");

const dialogueBox = document.getElementById("dialogueBox");
const speakerName = document.getElementById("speakerName");
const dialogueText = document.getElementById("dialogueText");

let fullscreenReady = false;
let rotationReady = false;
let dialogueIndex = 0;


/* DIALOGUE SCRIPT */

const dialogue = [
    {
        type: "speech",
        name: "Rose",
        text: "Mr. Hawthorn! You're finally awake!"
    },
    {
        type: "speech",
        name: "Gregory",
        text: "Must you announce it so loudly?"
    },
    {
        type: "action"
    },
    {
        type: "speech",
        name: "Rose",
        text: "But I have something important to tell you!"
    }
];


/* CHECK WELCOME SCREEN */

function checkReady() {
    if (fullscreenReady && rotationReady) {
        welcomeScreen.classList.add("hidden");
        mainMenu.classList.remove("hidden");
    }
}


/* ENTER FULLSCREEN */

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


/* ROTATE TO LANDSCAPE */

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


/* RESET DIALOGUE */

function resetDialogue() {
    dialogueIndex = 0;

    dialogueBox.classList.add("hidden");

    speakerName.textContent = "";
    dialogueText.textContent = "";
}


/* START GAME */

startGameButton.addEventListener("click", () => {
    resetDialogue();

    mainMenu.classList.add("hidden");
    gameScene.classList.remove("hidden");
});


/* DIALOGUE SYSTEM */

gameScene.addEventListener("click", (event) => {

    // Ignore clicks on the exit button
    if (event.target.closest("#gameExitButton")) {
        return;
    }

    // Hide dialogue when the scene ends
    if (dialogueIndex >= dialogue.length) {
        dialogueBox.classList.add("hidden");
        return;
    }

    const current = dialogue[dialogueIndex];

    // Show character dialogue
    if (current.type === "speech") {
        speakerName.textContent = current.name;
        dialogueText.textContent = current.text;

        dialogueBox.classList.remove("hidden");
    }

    // Hide dialogue during actions
    else if (current.type === "action") {
        dialogueBox.classList.add("hidden");
    }

    dialogueIndex++;
});


/* RETURN TO MAIN MENU */

gameExitButton.addEventListener("click", () => {
    resetDialogue();

    gameScene.classList.add("hidden");
    mainMenu.classList.remove("hidden");
});


/* EXIT GAME */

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

    resetDialogue();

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
