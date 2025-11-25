let botonpasar = document.getElementById("botonpasar")
let botonvolver = document.getElementById("botonvolver")
let botonaleatorio = document.getElementById("botonaleatorio")
let imagenuno = document.getElementById("imagen")


let indice = 0

let arrayimagenes = ["./img/lapedrera.jpg", "./img/potrero.jpg", "./img/villicum.jpg", "./img/rosendo.jpg"]


botonpasar.addEventListener("click", function(){
 indice++ 
 imagenuno.src=arrayimagenes[indice]
})

botonvolver.addEventListener("click", function(){
 indice--
 imagenuno.src=arrayimagenes[indice]
})

botonaleatorio.addEventListener("click", function(){
 let numaleatorio= parseInt(Math.random() * arrayimagenes.length);
 imagenuno.src=arrayimagenes[numaleatorio]
})