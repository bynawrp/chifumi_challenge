
import { p1, p2, game, playGame, endGame, checkMaxRound } from "../controller/game_controller.js"
import { rl } from "../index.js"
import dotenv from "dotenv"
import path from "path"

const cwd = process.cwd()
const filePath = path.join(cwd, "..", ".env")

dotenv.config()

const choices = process.env.CHIFUMI.split(",")

const commands = [
    {
        name: "play",
        description: "Joue une partie"
    },
    {
        name: 'view',
        description: "Affiche le score des joueurs"
    },
    {
        name: 'reset',
        description: "Réinitialise les scores des joueurs"
    },
    {
        name: 'help',
        description: "Affiche la liste des commandes disponibles"
    },
    {
        name: 'quit',
        description: "Quitte le programme"
    }
];

export const showMenu = () => {
    console.group("\nVoici la liste des commandes disponible")
    console.table(commands)
    console.groupEnd()
}

export const askPlayer = () => {
    console.log(`\n-------------- Manche ${game.round + 1}/${game.maxRound} --------------`)
    console.log(`Score actuel - ${p1.name}: ${p1.score} | ${p2.name}: ${p2.score}`)

    rl.question(`\n${p1.name}, faites votre choix (${choices.join(", ")}) :\n`, (choice1) => {
        if (!choices.includes(choice1)) {
            console.log("\nChoix invalide.")
            askPlayer();
            return;
        }

        const randomChoice = choices[Math.floor(Math.random() * choices.length)]

        playGame(choice1, randomChoice)

        if (checkMaxRound()) {
            endGame()

            showMenu()
            rl.prompt()
        } else {
            askPlayer()
        }

    })
}