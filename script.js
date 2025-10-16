
const botaoPlayPause = document.getElementById("play-pause");
const audio = document.getElementById("audio-capitulo");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const capitulo = document.getElementById("capitulo")
const qtdCapitulo = 10;

let taTocando = false;
let capituloAtual = 1;

function playFaixa(){
    audio.play();
    taTocando = true;
    botaoPlayPause.classList.add("tocando");
}
function pausarFaixa(){
    audio.pause();
    taTocando = false;
    botaoPlayPause.classList.remove("tocando");
}
function playOuPause(){
    if (taTocando === true){
        pausarFaixa();
    } else {
        playFaixa();
    }
}

function proximoCapitulo(){

    pausarFaixa();
    if (capituloAtual < qtdCapitulo){
        capituloAtual = capituloAtual + 1;
    } else {
        capituloAtual = 1;
    }
    audio.src = "audios/" + capituloAtual +".mp3"
    capitulo.innerText = "Capitulo " + capituloAtual
}

function capituloAnterior(){

    pausarFaixa();
    if (capituloAtual === 1){
        capituloAtual = qtdCapitulo;
    } else {
        capituloAtual = capituloAtual - 1;
    }
    audio.src = "audios/" + capituloAtual +".mp3"
    capitulo.innerText = "Capitulo " + capituloAtual
}
    
botaoPlayPause.addEventListener("click", playOuPause);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);