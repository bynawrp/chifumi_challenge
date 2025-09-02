import Player from "../class/player.js"
import Game from "../class/game.js"

export const p1 = new Player("Byna")
export const p2 = new Player("Robot84")
export const game = new Game(p1, p2)


export const viewStats = () => {
    console.table([p1, p2], ['name', 'victory'])
}

export const playGame = (choice1, choice2) => {
    game.play(choice1, choice2)
}

export const endGame = () => {
    if (p1.score > p2.score) {
        p1.winGame()
        console.log(`\n${p1.name} remporte la partie !`)
    } else if (p2.score > p1.score) {
        p2.winGame()
        console.log(`\n${p2.name} remporte la partie !`)
    } else {
        console.log("\nÉgalité parfaite !")
    }

    p1.resetScore()
    p2.resetScore()
    game.resetRound()
}

export const checkMaxRound = () => {
    if (game.round === game.maxRound) {
        return true
    }
    return false
}

export const resetStats = () => {
    p1.resetVictory();
    p2.resetVictory();
    console.log("Le score des joueurs a été réinitialisé.")
}
