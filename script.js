// ==================================
// Função para mudar de página
// ==================================
function openPage(pageId) {
    const contents = document.querySelectorAll('.content');
    contents.forEach(content => content.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// ==================================
// CONFIGURAÇÃO DA CONTAGEM
// ==================================

// ⏰ Defina aqui o tempo exato:
const totalDays = 42;
const totalHours = 19;
const totalMinutes = 16;
const totalSeconds = 50;

// Calcula o tempo total em milissegundos
const totalTime =
    ((totalDays * 24 * 60 * 60) +
        (totalHours * 60 * 60) +
        (totalMinutes * 60) +
        totalSeconds) * 1000;

const countdownKey = "countdown_end_time"; // chave no localStorage
const countdownConfigKey = "countdown_config"; // chave de configuração

// Monta um objeto com a configuração atual
const currentConfig = { days: totalDays, hours: totalHours, minutes: totalMinutes, seconds: totalSeconds };

// Recupera configuração anterior salva
const savedConfig = JSON.parse(localStorage.getItem(countdownConfigKey));
let endTime;

// ==================================
// Verifica se o tempo total mudou
// ==================================
if (
    !savedConfig ||
    savedConfig.days !== currentConfig.days ||
    savedConfig.hours !== currentConfig.hours ||
    savedConfig.minutes !== currentConfig.minutes ||
    savedConfig.seconds !== currentConfig.seconds
) {
    // Configuração diferente → zera e cria novo contador
    endTime = new Date(Date.now() + totalTime);
    localStorage.setItem(countdownKey, endTime.getTime());
    localStorage.setItem(countdownConfigKey, JSON.stringify(currentConfig));
} else {
    // Mesma configuração → continua de onde parou
    const savedEndTime = localStorage.getItem(countdownKey);
    endTime = new Date(parseInt(savedEndTime));
}

// ==================================
// ELEMENTOS DO HTML
// ==================================
const countdownElement = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
};

// ==================================
// FUNÇÃO DE ATUALIZAÇÃO DO CONTADOR
// ==================================
function updateCountdown() {
    const now = new Date();
    const remainingTime = endTime - now;

    if (remainingTime <= 0) {
        clearInterval(countdownInterval);
        localStorage.removeItem(countdownKey);
        localStorage.removeItem(countdownConfigKey);
        document.getElementById("countdown").innerText = "🎉 ENFIM FORMADOS! FIM! 🎓";
        return;
    }

    const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

    countdownElement.days.innerText = days;
    countdownElement.hours.innerText = String(hours).padStart(2, '0');
    countdownElement.minutes.innerText = String(minutes).padStart(2, '0');
    countdownElement.seconds.innerText = String(seconds).padStart(2, '0');
}

// ==================================
// INICIA O CONTADOR
// ==================================
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();




// Função para enviar mídia
function enviarMidia(inputId, galeriaId) {
    const input = document.getElementById(inputId);
    const galeria = document.getElementById(galeriaId);

    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const div = document.createElement('div');
            div.className = 'gallery-item';

            const img = document.createElement('img');
            img.src = e.target.result;
            img.alt = "Mídia enviada pelo usuário";

            div.appendChild(img);
            galeria.appendChild(div);
        }
        reader.readAsDataURL(input.files[0]);
    }
}


// Função para configurar o arrastar e soltar
function setupDragAndDrop(areaId, inputId) {
    const uploadDropArea = document.getElementById(areaId);
    const uploadInput = document.getElementById(inputId);


    uploadDropArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadDropArea.classList.add('dragging');
    });


    uploadDropArea.addEventListener('dragleave', () => {
        uploadDropArea.classList.remove('dragging');
    });


    uploadDropArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadDropArea.classList.remove('dragging');
        uploadInput.files = e.dataTransfer.files;
    });
}


// Configura o arrastar e soltar para as áreas de upload desejadas
setupDragAndDrop('fotos', 'foto-upload');
setupDragAndDrop('memes', 'meme-upload');





