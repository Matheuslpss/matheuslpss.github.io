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
function openWindow(id) {
    const win = document.getElementById(id);
    win.classList.remove("hidden");

    const taskButton = document.querySelector(`.task-btn[data-window="${id}"]`);
    taskButton.classList.remove("hidden");
}

function closeWindow(id) {
    const win = document.getElementById(id);
    win.classList.add("hidden");

    const taskButton = document.querySelector(`.task-btn[data-window="${id}"]`);
    taskButton.classList.add("hidden");
}

const icons = document.querySelectorAll(".icon");

icons.forEach(function (icon) {
    icon.addEventListener("dblclick", function () {
        openWindow(icon.dataset.window);
    });
});

const openButtons = document.querySelectorAll(".actions [data-window], .start-menu [data-window]");

openButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        openWindow(button.dataset.window);
    });
});

const closeButtons = document.querySelectorAll(".btn-close");

closeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const win = button.closest(".window");
        closeWindow(win.id);
    });
});

const minButtons = document.querySelectorAll(".btn-min");

minButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const win = button.closest(".window");
        win.classList.add("hidden");
    });
});

const taskButtons = document.querySelectorAll(".task-btn");

taskButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        openWindow(button.dataset.window);
    });
});