const botao = document.getElementById("button");
const corpoPagina = document.body;
const container = document.getElementById("container");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const icone = document.getElementById("icone")

let curtida = false;

botao.addEventListener("click",() => {
    if(curtida === false){
        corpoPagina.style.backgroundColor = "";
        corpoPagina.style.color = "#ffffff";

        container.style.backgroundColor = "#e5383b"
        container.style.border = "1px solid #780116"
        botao.style.backgroundColor = "#ff758f"
        botao.style.color = "#74121d"
        
        texto.style.color = "#000000"

        icone.innerText = "❤️"
        botao.innerText = "❤️ Você curtiu"
        texto.innerText =  "Você Curtiu"

        curtida = true;
    }
    else{
        corpoPagina.style.backgroundColor = "";
        corpoPagina.style.color = "#ffffff";

        container.style.backgroundColor = "#ffffff"
        container.style.border = "1px solid #000000"
        botao.style.backgroundColor = "#fff275"
        botao.style.color = "#000000"
        titulo.style.color = "#000000"
        texto.style.color = "#000000"

        texto.innerText =  "Clique no botão para curtir"
        icone.innerText = "👎"
        botao.innerText = "👎Não curtido"
        

        curtida = false;
    }
})