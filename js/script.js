//dom
const alvo = document.querySelector('#alvo')
const texto = document.querySelector('#texto')
const btsonic = document.querySelector('#btsonic')
const btcream = document.querySelector('#btcream')
const bttails = document.querySelector('#bttails')
const btamy = document.querySelector('#btamy')
const btknu = document.querySelector('#btknu')

//evento
btsonic.addEventListener('click', sonic)
btcream.addEventListener('click', cream)
bttails.addEventListener('click', tails)
btamy.addEventListener('click', amy)
btknu.addEventListener('click', knu)

//função

function sonic(){
    alvo.src = 'images/sonic 2.gif'
    texto.textContent = 'Sonic'
}

function cream(){
    alvo.src = 'images/cream.gif'
    texto.textContent = 'Cream'
}

function tails(){
    alvo.src = 'images/tails-cute.gif'
    texto.textContent = 'Tails'
}

function amy(){
    alvo.src = 'images/amy.gif'
    texto.textContent = 'Amyㅤ'
}

function knu(){
    alvo.src = 'images/knu.gif'
    texto.textContent = 'Knuckles'
}




