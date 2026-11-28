// ============================================================
// PORTFÓLIO RETRÔ · JavaScript
// Esse arquivo começa vazio de propósito: é aqui que VOCÊ programa.
//  
//  1. Relógio da barra de tarefas
//  2. Abrir janelas (ícones, botões e menu)
//  3. Fechar e minimizar janelas
//  4. Janela clicada vai pra frente
//  5. Arrastar janelas pela barra de título
//  6. Menu Iniciar
//  7. Terminal interativo
//  8. Formulário de contato com validação
//
// Dica: os elementos que você vai precisar já têm id ou classe no index.html.
// ============================================================
// CLOCK:
const clock =document.querySelector ("#clock");
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    if (hours<10){
       hours = "0" + hours;
    }
    let minutes = now.getMinutes();
    if (minutes<10){
        minutes = "0" + minutes;
    }
    const time = `${hours}:${minutes}`;
    clock.textContent = time;
}
updateClock();
setInterval(updateClock, 1000);
//BUTTONS
const projectsIcon = document.querySelector('.icon[data-window="win-projetos"]');
const projectsWindow = document.querySelector("#win-projetos");

projectsIcon.addEventListener("dblclick", function () {
    projectsWindow.classList.remove("hidden");
});