
const cronometro = document.querySelector("#cronometro")
const btIniciar = document.querySelector("#btnIniciar")
const btPausar = document.querySelector('#btnPausar')
const btReiniciar = document.querySelector("#btnReiniciar")
const btVoltas = document.querySelector("#btnVolta")

const lista = document.querySelector("#listaVoltas")

let numeroVolta = 1
let segundos = 0
let intervalo

btPausar.disabled = true;
cronometro.textContent = '00:00'

btIniciar.addEventListener("click", () => {
    intervalo = setInterval(() => {

        segundos++
        atualizarCronometro()
    }, 1000)

    btIniciar.disabled = true
    btPausar.disabled = false
})

btPausar.addEventListener("click", () => {
    clearInterval((intervalo))
    intervalo = null

    btIniciar.disabled = false
    btPausar.disabled = true

    atualizarCronometro()
})

btReiniciar.addEventListener("click", () => {
    clearInterval((intervalo))
    intervalo = null

    segundos = 0

    btIniciar.disabled = false
    btPausar.disabled = true

    numeroVolta = 1
    lista.textContent = ""


    atualizarCronometro()

})



btVoltas.addEventListener("click", () => {
    const tempoAtual = cronometro.textContent

    const li = document.createElement('li')
    li.textContent = `${numeroVolta}º Volta - ${tempoAtual}`
    numeroVolta++
    lista.appendChild(li)


})

function atualizarCronometro() {

    const minutos = Math.floor(segundos / 60)
    const segundosRestantes = segundos % 60

    const minutosFormatados = String(minutos).padStart(2, "0");
    const segundosFormatados = String(segundosRestantes).padStart(2, "0");
    cronometro.textContent = `${minutosFormatados}:${segundosFormatados}`
}
