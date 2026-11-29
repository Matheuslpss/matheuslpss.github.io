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
let topZ = 1;

function focusWindow(win) {
    topZ = topZ + 1;
    win.style.zIndex = topZ;

    const allWindows = document.querySelectorAll(".window");
    allWindows.forEach(function (otherWin) {
        otherWin.classList.add("inactive");
    });
    win.classList.remove("inactive");

    const allTaskButtons = document.querySelectorAll(".task-btn");
    allTaskButtons.forEach(function (otherButton) {
        otherButton.classList.remove("active");
    });
    const taskButton = document.querySelector(`.task-btn[data-window="${win.id}"]`);
    taskButton.classList.add("active");
}

function openWindow(id) {
    const win = document.getElementById(id);
    win.classList.remove("hidden");

    const taskButton = document.querySelector(`.task-btn[data-window="${id}"]`);
    taskButton.classList.remove("hidden");

    focusWindow(win);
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

const windows = document.querySelectorAll(".window");

windows.forEach(function (win) {
    win.addEventListener("mousedown", function () {
        focusWindow(win);
    });
});

const titleBars = document.querySelectorAll(".title-bar");

titleBars.forEach(function (bar) {
    bar.addEventListener("pointerdown", function (event) {
        if (event.target.closest("button")) {
            return;
        }

        const win = bar.closest(".window");
        const distanceX = event.clientX - win.offsetLeft;
        const distanceY = event.clientY - win.offsetTop;

        bar.setPointerCapture(event.pointerId);

        function moveWindow(moveEvent) {
            const newLeft = moveEvent.clientX - distanceX;
            const newTop = Math.max(0, moveEvent.clientY - distanceY);
            win.style.left = newLeft + "px";
            win.style.top = newTop + "px";
        }

        function stopMoving() {
            bar.removeEventListener("pointermove", moveWindow);
            bar.removeEventListener("pointerup", stopMoving);
        }

        bar.addEventListener("pointermove", moveWindow);
        bar.addEventListener("pointerup", stopMoving);
    });
});

// START MENU
const startButton = document.getElementById("start-btn");
const startMenu = document.getElementById("start-menu");

function closeStartMenu() {
    startMenu.classList.add("hidden");
    startButton.classList.remove("pressed");
}

startButton.addEventListener("click", function () {
    startMenu.classList.toggle("hidden");
    startButton.classList.toggle("pressed");
});

document.addEventListener("click", function (event) {
    const clickedInsideMenu = startMenu.contains(event.target);
    const clickedStartButton = startButton.contains(event.target);

    if (!clickedInsideMenu && !clickedStartButton) {
        closeStartMenu();
    }
});

const startMenuItems = startMenu.querySelectorAll("button, a");

startMenuItems.forEach(function (item) {
    item.addEventListener("click", closeStartMenu);
});

// TERMINAL
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");
const terminalScreen = terminalForm.closest(".terminal");

const commands = {
    help: [
        "Comandos disponíveis:",
        "  sobre     quem sou eu",
        "  stack     tecnologias que uso",
        "  projetos  meus projetos",
        "  contato   como falar comigo",
        "  clear     limpa a tela"
    ],
    sobre: [
        "Matheus dos Santos Lopes · Maceió, AL",
        "Desenvolvedor Full Stack com foco em back-end.",
        "Java, Spring Boot e Angular."
    ],
    stack: [
        "JAVA  SPRING BOOT  ANGULAR",
        "TYPESCRIPT  JAVASCRIPT  NODE.JS",
        "POSTGRESQL  MYSQL  DOCKER  GIT"
    ],
    projetos: [
        "1. Cardápio Digital e Gestão de Pedidos (Angular + Spring Boot)",
        "2. Site para Pousada",
        "3. Portfólio retrô (este site)",
        "Dê dois cliques na pasta Projetos para ver mais."
    ],
    contato: [
        "Abrindo a janela de contato..."
    ]
};

function printLine(text) {
    const line = document.createElement("div");
    line.textContent = text;
    terminalOutput.appendChild(line);
}

terminalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();
    terminalInput.value = "";

    printLine("C:\\> " + command);

    if (command === "") {
        return;
    }

    if (command === "clear") {
        terminalOutput.textContent = "";
        return;
    }

    const answer = commands[command];

    if (answer) {
        answer.forEach(printLine);
    } else {
        printLine(`'${command}' não é reconhecido como um comando. Digite "help".`);
    }

    if (command === "contato") {
        openWindow("win-contato");
    }

    terminalScreen.scrollTop = terminalScreen.scrollHeight;
});

// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("c-nome");
const emailInput = document.getElementById("c-email");
const messageInput = document.getElementById("c-msg");
const formStatus = document.getElementById("form-status");

const myEmail = "matheuslopesmtb@gmail.com";

contactForm.noValidate = true;

function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.classList.remove("error", "ok");
    formStatus.classList.add(type);
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "" || email === "" || message === "") {
        showStatus("Preencha todos os campos.", "error");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showStatus("Digite um e-mail válido.", "error");
        return;
    }

    if (message.length < 10) {
        showStatus("A mensagem precisa ter pelo menos 10 caracteres.", "error");
        return;
    }

    const subject = `Contato pelo portfólio - ${name}`;
    const body = `${message}\n\nNome: ${name}\nE-mail: ${email}`;
    const mailtoLink = `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    showStatus("Abrindo seu programa de e-mail...", "ok");
    contactForm.reset();
});
