class Player {
    constructor(name) {
        this.name = name
        this.score = 0
        this.victory = 0
    }

    winParty() {
        this.score++
    }

    winGame() {
        this.victory++
    }

    resetVictory() {
        this.victory = 0
    }

    resetScore() {
        this.score = 0
    }
}

export default Player;