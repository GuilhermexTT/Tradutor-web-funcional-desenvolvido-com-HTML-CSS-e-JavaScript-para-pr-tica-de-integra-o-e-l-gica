// Pegar o texto que vai ser traduzido
let inputtexto = document.querySelector(".input-texto")
let traducao = document.querySelector(".traducao")
let idioma = document.querySelector(".idioma")
async function traduzir() {

    // url com o texto e idioma
    let url = "https://api.mymemory.translated.net/get?q=" + inputtexto.value + "&langpair=pt-BR|" + idioma.value
    // resposta do servidor
    let resposta = await fetch(url)
    // convertendo para json
    let dados = await resposta.json()
    traducao.innerHTML = dados.responseData.translatedText
    console.log(dados)
}

// https://api.mymemory.translated.net/get?q=(TEXTO)&langpair=en|it

function ouvirvoz() {
    //Transcrição de audio
   let voz = window.webkitSpeechRecognition
   let reconhecimento = new voz()
   reconhecimento.lang = "pt-BR"
   reconhecimento.onresult = (resultado) => {
    
    let transcriçao = resultado.results[0][0].transcript
    inputtexto.textContent = transcriçao
    console.log(transcriçao)
   }
   reconhecimento.start()
}