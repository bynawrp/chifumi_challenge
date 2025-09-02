class Game {
    constructor(_p1, _p2, _maxRound = 3) {
        this.p1 = _p1
        this.p2 = _p2
        this.round = 0
        this.maxRound = _maxRound
    }
    resultRound(choice1, choice2, winner = null) {
        console.group(`\nRésultat : ${winner ? (winner.name + " est gagnant") : "Match nul"}`)
        console.log(`${this.p1.name} a choisi ${choice1}`)
        console.log(`${this.p2.name} a choisi ${choice2}`)
        console.groupEnd()
    }

    determineWinner(choice1, choice2) {
        if (choice1 === choice2) {
            return null
        }
        if (
            (choice1 === "pierre" && choice2 === "ciseaux") ||
            (choice1 === "feuille" && choice2 === "pierre") ||
            (choice1 === "ciseaux" && choice2 === "feuille")
        ) {
            return this.p1
        } else {
            return this.p2
        }
    }
    play(choice1, choice2) {
        const winner = this.determineWinner(choice1, choice2)
        this.round++

        if (winner) {
            winner.winParty()
            this.resultRound(choice1, choice2, winner);

        } else {
            this.resultRound(choice1, choice2);
        }
    }

    resetRound() {
        this.round = 0;
    }

}

export default Game;