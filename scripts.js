

const formulario = document.querySelector(".formulario");

const mascara = document.querySelector(".mascara-form");

const link = document.querySelector(".link");

function mostrarform(){
    formulario.style.left = "50%";
    formulario.style.transform = "translateX(-50%)"; // translatex para mover o formulario para esquerda, -50% para centralizar
    mascara.style.visibility = "visible"; // mascara. style(porque vou mudar o estilo) .visibility (propriedade que quero mudar) = "visible" (valor que quero dar a propriedade)
}

function esconderform(){
    formulario.style.left = "-340px";
    formulario.style.transform = "translateX(0)"; // quando n temos um "ponto original" por padrao vai ser 0
    mascara.style.visibility = "hidden";
}
 
function mostrarformlink(){
    formulario.style.left = "50%";
    formulario.style.transform = "translateX(-50%)";
    mascara.style.visibility = "visible";
}
