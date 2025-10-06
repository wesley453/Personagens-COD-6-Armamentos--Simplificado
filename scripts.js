// Seleciona os botões de navegação e os itens
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');

let active = 0;
const total = items.length;
let timer;

// Função para atualizar a exibição dos itens
function update(direction) {
    // Remove classe 'active' do item e dot atual
    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.dot.active').classList.remove('active');

    // Remove a classe 'active' de todos os círculos
    document.querySelectorAll('.circle').forEach(circle => {
        circle.classList.remove('active');
    });

    // Atualiza o índice ativo baseado na direção
    if (direction > 0) {
        active = active + 1;
        if (active === total) {
            active = 0; // Volta para o início se atingir o final
        }
    } else if (direction < 0) {
        active = active - 1;
        if (active < 0) {
            active = total - 1; // Volta para o fim se atingir o início
        }
    }

    // Adiciona a classe 'active' ao novo item, dot e círculo correspondente
    items[active].classList.add('active');
    if (dots[active]) {
        dots[active].classList.add('active'); // Certifica que exista
    }
    document.querySelectorAll('.circle')[active].classList.add('active'); // Ativa o círculo correspondente

    // Atualiza o indicador numérico
    numberIndicator.textContent = String(active + 1).padStart(2, '0');
}

// Inicializa o temporizador para navegar automaticamente
clearInterval(timer);
timer = setInterval(() => {
    update(1);
}, 5000);

// Listeners para os botões
prevButton.addEventListener('click', () => {
    update(-1);
});

nextButton.addEventListener('click', () => {
    update(1);
});

// Inicializa para mostrar o primeiro item
update(0);
