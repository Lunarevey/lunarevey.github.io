
// GET HTML ELEMENTS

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


// DIALOGUE SCRIPT

const dialogue = [
    {
        name: "Rose",
        text: "Hewo there Mr/Mrs beta tester!"
    },
    {
        name: "Rose",
        text: "we are still in the very first page of this website so don't worry!!!"
    }
];


// CHECK WELCOME SCREEN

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

        console.error(error);
    }
});


// ROTATE SCREEN

rotateButton.addEventListener("click", async () => {
    if (!fullscreenReady || !document.fullscreenElement) {
        statusMessage.textContent =
            "Please enter fullscreen first!";

        return;
    }

    try {
        await screen.orientation.lock("landscape");

        rotationReady = true;

        rotateButton.querySelector("strong").textContent =
            "Landscape enabled ✓";

        statusMessage.textContent =
            "Everything is ready! Welcome!";

        checkReady();

    } catch (error) {
        statusMessage.textContent =
            "Please enable auto-rotate and turn your phone sideways.";

        console.error(error);
    }
});


// SHOW CURRENT DIALOGUE

function showDialogue() {
    if (dialogueIndex >= dialogue.length) {
        dialogueBox.classList.add("hidden");
        return;
    }

    const current = dialogue[dialogueIndex];

    speakerName.textContent = current.name;
    dialogueText.textContent = current.text;

    dialogueBox.classList.remove("hidden");
}


// START GAME

startGameButton.addEventListener("click", () => {
    dialogueIndex = 0;

    mainMenu.classList.add("hidden");
    gameScene.classList.remove("hidden");

    // Show Rose's first sentence immediately
    showDialogue();
});


// ADVANCE DIALOGUE

gameScene.addEventListener("click", (event) => {

    // Ignore the exit button
    if (event.target.closest("#gameExitButton")) {
        return;
    }

    // Stop once all dialogue is finished
    if (dialogueIndex >= dialogue.length) {
        return;
    }

    dialogueIndex++;
    showDialogue();
});


// RESET DIALOGUE

function resetDialogue() {
    dialogueIndex = 0;

    dialogueBox.classList.add("hidden");
    speakerName.textContent = "";
    dialogueText.textContent = "";
}


// RETURN TO MAIN MENU

gameExitButton.addEventListener("click", () => {
    resetDialogue();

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
        console.error(error);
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
