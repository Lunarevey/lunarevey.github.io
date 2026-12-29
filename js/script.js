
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

const roseSprite = document.getElementById("roseSprite");

let fullscreenReady = false;
let rotationReady = false;
let dialogueIndex = 0;
let currentSprite = null;
let hopAnimation = null;


// ROSE SPRITES

// Keep the original sprite path from the HTML.
const neutralSprite = roseSprite.src;

// Find the wink sprite in the same folder.
const winkSprite = new URL(
    "rose-wink.png",
    neutralSprite
).href;

// Preload the wink sprite.
const preloadWink = new Image();
preloadWink.src = winkSprite;


// DIALOGUE SCRIPT

const dialogue = [
    {
        name: "Rose",
        text: "Hewo there Mr/Mrs beta tester!",
        sprite: neutralSprite
    },
    {
        name: "Rose",
        text: "we are still in the very first page of this website so don't worry!!!",
        sprite: winkSprite
    }
];


// SPRITE HOP ANIMATION

function changeSprite(newSprite, animate = true) {

    // Don't jump if the sprite hasn't changed.
    if (currentSprite === newSprite) {
        return;
    }

    roseSprite.src = newSprite;
    currentSprite = newSprite;

    // Cancel any previous jump.
    if (hopAnimation) {
        hopAnimation.cancel();
        hopAnimation = null;
    }

    // Respect reduced-motion preferences.
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (animate && !reducedMotion) {

        hopAnimation = roseSprite.animate(
            [
                {
                    transform: "translate(-50%, 0)"
                },
                {
                    transform: "translate(-50%, -12px)",
                    offset: 0.35
                },
                {
                    transform: "translate(-50%, -4px)",
                    offset: 0.65
                },
                {
                    transform: "translate(-50%, 0)"
                }
            ],
            {
                duration: 300,
                easing: "ease-out"
            }
        );
    }
}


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

    // Change expression with a little hop.
    changeSprite(current.sprite);

    dialogueBox.classList.remove("hidden");
}


// START GAME

startGameButton.addEventListener("click", () => {
    dialogueIndex = 0;

    // Reset Rose to her neutral expression.
    changeSprite(neutralSprite, false);

    mainMenu.classList.add("hidden");
    gameScene.classList.remove("hidden");

    showDialogue();
});


// ADVANCE DIALOGUE

gameScene.addEventListener("click", (event) => {

    // Ignore the exit button.
    if (event.target.closest("#gameExitButton")) {
        return;
    }

    // Stop once all dialogue is finished.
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

    changeSprite(neutralSprite, false);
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
