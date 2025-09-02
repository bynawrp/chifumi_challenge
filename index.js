import { viewStats, resetStats } from "./controller/game_controller.js"
import { showMenu, askPlayer } from "./utils/utils.js"

import readline from "node:readline"

export const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false,
    prompt: '\nCHOIX > '
})

showMenu()
rl.prompt()
rl.on("line", (chunk) => {
    const data = chunk.trim();
    let inQuestion = false;

    switch (data) {
        case "play":
            inQuestion = true;
            askPlayer();
            break;

        case "view":
            viewStats();
            break;

        case "reset":
            resetStats();
            break;

        case "quit":
            rl.close()
            break;

        case "help":
            showMenu()
            break;

        default:
            console.log("Commande inconnue.")
            showMenu()
    }
    if (!inQuestion) rl.prompt()
})

rl.on("close", () => {
    console.log("Fermeture du programme...")
    process.exit(0)
})