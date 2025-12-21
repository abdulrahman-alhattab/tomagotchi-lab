/*-------------------------------- Constants --------------------------------*/

// /*---------------------------- Variables (state) ----------------------------*/
const state = {
  boredom: 0,
  hunger: 0,
  sleepiness: 0
}
console.log(state)

let timer

let gameOver

// /*------------------------ Cached Element References ------------------------*/
const boredomEl = document.querySelector('#boredom-stat')
const hungerEl = document.querySelector('#hunger-stat')
const sleepinessEl = document.querySelector('#sleepiness-stat')
const playElement = document.querySelector('#play')
const feedElement = document.querySelector('#feed')
const sleepElement = document.querySelector('#sleep')
const gameMessageEl = document.querySelector('#message')

const resetEl = document.querySelector('#restart')
console.log(gameMessageEl)

// /*-------------------------------- Functions --------------------------------*/
function runGame() {
  updatestates()
  checkGameOver()
  render()
}

function init() {
  timer = setInterval(runGame, 2000)
  gameOver = false
  gameMessageEl.classList.add('hidden')
}

init()

function render() {
  boredomEl.textContent = state.boredom
  hungerEl.textContent = state.hunger
  sleepinessEl.textContent = state.sleepiness

  if (gameOver === true) {
    gameMessageEl.classList.remove('hidden')
  }
}

function updatestates() {
  state.boredom += 2
  state.hunger += 2
  state.sleepiness += 2
}

function checkGameOver() {
  if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
    gameOver = true
  }
}

function playBtnClick() {
  state.boredom = 0
  state.hunger = 0
  state.sleepiness = 0
  render()
}

function feedBtnClick() {
  state.boredom = 0
  state.hunger = 0
  state.sleepiness = 0
  render()
}

function sleepBtnClick() {
  state.boredom = 0
  state.hunger = 0
  state.sleepiness = 0
  render()
}
// /*----------------------------- Event Listeners -----------------------------*/
document.querySelector('#play').addEventListener('click', playBtnClick)
document.querySelector('#feed').addEventListener('click', feedBtnClick)
document.querySelector('#sleep').addEventListener('click', sleepBtnClick)
// document.querySelector('#feed').addEventListener('click', playBtnClick);
// document.querySelector('#sleep').addEventListener('click', playBtnClick);
document.querySelector('#restart').addEventListener('\oclick', playBtnClick)
