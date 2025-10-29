// script.js

// === 1. Lógica de Tema (Modo Claro/Escuro) ===
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const THEME_KEY = 'notion_finance_theme';

function applyTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.querySelector('.icon').innerHTML = '🌙'; 
    } else {
        body.classList.remove('dark-mode');
        themeToggle.querySelector('.icon').innerHTML = '💡';
    }
    localStorage.setItem(THEME_KEY, theme);
}

// Verifica a preferência salva ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(savedTheme);
});

// Adiciona o evento de clique para alternar o tema
themeToggle.addEventListener('click', () => {
    const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
});


// === 2. Lógica de Comando de Voz (Preparação) ===
const voiceBtn = document.getElementById('floating-voice-btn');
const commandInput = document.getElementById('command-input');
const submitBtn = document.getElementById('submit-command-btn');

// Função placeholder que será o foco da próxima etapa
function processarComando(comando) {
    // ESTE É O PRÓXIMO PASSO CRUCIAL:
    // Aqui a lógica irá analisar o texto (ex: "Adicionar 50 reais de almoço")
    // e transformar em dados estruturados.
    console.log(`[PROCESSAR] Comando recebido: ${comando}`);
    
    // Por enquanto, apenas um alerta para feedback
    alert(`Comando recebido: "${comando}". Preparando para adicionar ao sistema financeiro!`);
}


// Verifica se a API de Reconhecimento de Voz está disponível
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'pt-BR';
    recognition.interimResults = false; 
    recognition.maxAlternatives = 1;

    // EVENTO: Resultado do Reconhecimento
    recognition.onresult = function(event) {
        const comando = event.results[0][0].transcript;
        commandInput.value = comando; // Coloca o comando no input
        
        // Chamada imediata da função de processamento ao receber o resultado
        processarComando(comando); 
    };

    // EVENTO: Fim do Reconhecimento
    recognition.onspeechend = function() {
        voiceBtn.classList.remove('listening');
        voiceBtn.title = 'Comando de Voz';
    };

    // EVENTO: Erro
    recognition.onerror = function(event) {
        console.error('Erro no reconhecimento de voz:', event.error);
        voiceBtn.classList.remove('listening');
        voiceBtn.title = 'Comando de Voz';
        if (event.error !== 'no-speech') {
            alert('Erro no microfone ou permissões negadas. Tente novamente.');
        }
    };

    // EVENTO: Clique no botão flutuante de microfone
    voiceBtn.addEventListener('click', () => {
        try {
            recognition.start();
            voiceBtn.classList.add('listening');
            voiceBtn.title = 'Escutando... Fale seu comando';
        } catch (e) {
            // Isso geralmente acontece se start for chamado mais de uma vez
            console.warn("Reconhecimento de voz já está ativo ou erro ao iniciar.", e);
        }
    });

} else {
    // Mensagem caso o navegador não suporte
    voiceBtn.disabled = true;
    voiceBtn.title = "Seu navegador não suporta a Web Speech API";
    console.warn("Web Speech API não suportada neste navegador.");
}

// EVENTO: Envio manual (pressionar seta ou ENTER no input)
submitBtn.addEventListener('click', () => {
    const comando = commandInput.value.trim();
    if (comando) {
        processarComando(comando);
        // Não limpar o input por enquanto para facilitar o debug
    }
});

commandInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        submitBtn.click();
    }
});