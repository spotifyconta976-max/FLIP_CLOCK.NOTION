class FlipClock {
    constructor() {
        this.hourElements = [
            document.getElementById('hour1'),
            document.getElementById('hour2')
        ];
        this.minuteElements = [
            document.getElementById('minute1'),
            document.getElementById('minute2')
        ];
        this.secondElements = [
            document.getElementById('second1'),
            document.getElementById('second2')
        ];
        
        this.previousTime = { hours: '', minutes: '', seconds: '' };
        this.init();
    }

    init() {
        // Atualizar imediatamente
        this.updateClock();
        
        // Atualizar a cada segundo
        setInterval(() => {
            this.updateClock();
        }, 1000);
        
        // Garantir que o relógio continue funcionando mesmo se a aba ficar inativa
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.updateClock();
            }
        });
        
        // Atualizar quando a janela ganhar foco
        window.addEventListener('focus', () => {
            this.updateClock();
        });
    }

    updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        // Atualizar horas com animação flip
        this.updateDigitWithFlip(this.hourElements[0], hours[0], this.previousTime.hours[0]);
        this.updateDigitWithFlip(this.hourElements[1], hours[1], this.previousTime.hours[1]);

        // Atualizar minutos com animação flip
        this.updateDigitWithFlip(this.minuteElements[0], minutes[0], this.previousTime.minutes[0]);
        this.updateDigitWithFlip(this.minuteElements[1], minutes[1], this.previousTime.minutes[1]);

        // Atualizar segundos com animação flip
        this.updateDigitWithFlip(this.secondElements[0], seconds[0], this.previousTime.seconds[0]);
        this.updateDigitWithFlip(this.secondElements[1], seconds[1], this.previousTime.seconds[1]);

        // Salvar tempo atual para próxima comparação
        this.previousTime = { hours, minutes, seconds };
    }

    updateDigitWithFlip(element, newValue, oldValue) {
        if (newValue !== oldValue) {
            // Adicionar classe de animação
            element.classList.add('flip');
            
            // Atualizar o valor após um pequeno delay para sincronizar com a animação
            setTimeout(() => {
                element.textContent = newValue;
            }, 300);
            
            // Remover classe de animação após completar
            setTimeout(() => {
                element.classList.remove('flip');
            }, 600);
        } else {
            // Se não mudou, apenas garantir que o valor está correto
            element.textContent = newValue;
        }
    }
}

// Inicializar o relógio quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new FlipClock();
});

// Garantir que o relógio continue funcionando mesmo com mudanças de rede
window.addEventListener('online', () => {
    // Recriar o relógio se a conexão voltar
    new FlipClock();
});

// Prevenir que o relógio pare devido a otimizações do navegador
setInterval(() => {
    // Manter a página "ativa" para evitar throttling
    document.title = `Flip Clock - ${new Date().toLocaleTimeString()}`;
}, 30000);

