const nome = prompt("Qual seu nome?");

const titulo = document.getElementById("boasvindas");

if (nome) {
    titulo.textContent = `Olá, ${nome}! Seja bem-vindo.`;
} else {
    titulo.textContent = "Olá, visitantes!";
}