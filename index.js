
let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
let playerEl = document.getElementById("player-el")
let startGameBtn = document.getElementById("start-game-btn")
let newCardBtn = document.getElementById("new-card-btn")

let cardRanks = [
    { label: "A", value: 11 },
    { label: "2", value: 2 },
    { label: "3", value: 3 },
    { label: "4", value: 4 },
    { label: "5", value: 5 },
    { label: "6", value: 6 },
    { label: "7", value: 7 },
    { label: "8", value: 8 },
    { label: "9", value: 9 },
    { label: "10", value: 10 },
    { label: "J", value: 10 },
    { label: "Q", value: 10 },
    { label: "K", value: 10 }
]

let cardSuits = ["♠", "♥", "♦", "♣"]

function getRandomCard() {
    let rank = cardRanks[Math.floor(Math.random() * cardRanks.length)]
    let suit = cardSuits[Math.floor(Math.random() * cardSuits.length)]
    let suitColor = suit === "♥" || suit === "♦" ? "red-suit" : "black-suit"

    return {
        value: rank.value,
        isAce: rank.label === "A",
        rankLabel: rank.label,
        suitSymbol: suit,
        suitColor: suitColor,
    }
}

function calculateSum() {
    let total = 0
    let aceCount = 0

    for (let i = 0; i < cards.length; i++) {
        total += cards[i].value
        if (cards[i].isAce) {
            aceCount += 1
        }
    }

    while (total > 21 && aceCount > 0) {
        total -= 10
        aceCount -= 1
    }

    return total
}

function startGame() {
    isAlive = true
    hasBlackJack = false
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = calculateSum()
    renderGame()
}

function renderGame() {
    cardsEl.innerHTML = "Cards: "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.innerHTML += cards[i].rankLabel + '<span class="' + cards[i].suitColor + '">' + cards[i].suitSymbol + '</span> '
    }
    
    sumEl.textContent = "Sum: " + sum
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.textContent = message
}


function newCard() {
    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard()
        cards.push(card)
        sum = calculateSum()
        renderGame()        
    }
}

startGameBtn.addEventListener("click", startGame)
newCardBtn.addEventListener("click", newCard)
