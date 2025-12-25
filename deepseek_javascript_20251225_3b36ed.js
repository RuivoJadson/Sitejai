// Variáveis globais
let clickCount = 0;
let isHello = true;
let isDarkTheme = false;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    updateDisplay();
    
    // Verificar preferência de tema salva
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        toggleTheme();
    }
    
    // Verificar contador salvo
    const savedCount = localStorage.getItem('clickCount');
    if (savedCount) {
        clickCount = parseInt(savedCount);
        updateDisplay();
    }
});

// Função principal para mudar a saudação
function changeGreeting() {
    const greetingElement = document.getElementById('greeting');
    const currentStatusElement = document.getElementById('current-status');
    
    // Efeito visual
    greetingElement.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        if (isHello) {
            greetingElement.textContent = 'Bem vindo';
            currentStatusElement.textContent = 'Bem vindo';
            isHello = false;
        } else {
            greetingElement.textContent = 'Olá';
            currentStatusElement.textContent = 'Olá';
            isHello = true;
        }
        
        // Incrementar contador
        clickCount++;
        
        // Salvar no localStorage
        localStorage.setItem('clickCount', clickCount.toString());
        
        // Restaurar transformação
        greetingElement.style.transform = 'scale(1)';
        
        // Atualizar display
        updateDisplay();
        
        // Efeito de confete (simples)
        createConfetti();
        
    }, 150);
}

// Atualizar todos os elementos de exibição
function updateDisplay() {
    document.getElementById('click-count').textContent = clickCount;
    
    // Mudar cor da saudação baseado no tema
    const greetingElement = document.getElementById('greeting');
    if (isDarkTheme) {
        greetingElement.style.color = '#ffffff';
    } else {
        greetingElement.style.color = '#000000';
    }
}

// Zerar o contador
function resetCounter() {
    if (clickCount > 0) {
        if (confirm('Tem certeza que deseja zerar o contador de cliques?')) {
            clickCount = 0;
            localStorage.setItem('clickCount', '0');
            updateDisplay();
            
            // Feedback visual
            const clickCountElement = document.getElementById('click-count');
            clickCountElement.style.color = '#ff416c';
            clickCountElement.style.transform = 'scale(1.3)';
            
            setTimeout(() => {
                clickCountElement.style.color = '';
                clickCountElement.style.transform = 'scale(1)';
            }, 500);
        }
    }
}

// Alternar entre tema claro e escuro
function toggleTheme() {
    const body = document.body;
    isDarkTheme = !isDarkTheme;
    
    if (isDarkTheme) {
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
        
        // Atualizar texto do botão
        document.querySelector('.theme-btn').innerHTML = '🌙 Tema Claro';
    } else {
        body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
        
        // Atualizar texto do botão
        document.querySelector('.theme-btn').innerHTML = '☀️ Tema Escuro';
    }
    
    updateDisplay();
}

// Efeito de confete simples
function createConfetti() {
    const container = document.getElementById('greeting-container');
    const colors = ['#ff416c', '#ff4b2b', '#36d1dc', '#5b86e5', '#6a11cb', '#2575fc'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '50%';
        confetti.style.opacity = '0.8';
        confetti.style.zIndex = '1000';
        
        container.appendChild(confetti);
        
        // Animação
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
            { transform: `translateY(${Math.random() * 100 + 50}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        // Remover após animação
        animation.onfinish = () => {
            confetti.remove();
        };
    }
}

// Tecla de atalho (Espaço para alternar saudação)
document.addEventListener('keydown', function(event) {
    if (event.code === 'Space') {
        event.preventDefault();
        changeGreeting();
    }
    
    // Tecla 'R' para resetar (com Ctrl)
    if (event.ctrlKey && event.code === 'KeyR') {
        event.preventDefault();
        resetCounter();
    }
    
    // Tecla 'T' para alternar tema (com Ctrl)
    if (event.ctrlKey && event.code === 'KeyT') {
        event.preventDefault();
        toggleTheme();
    }
});