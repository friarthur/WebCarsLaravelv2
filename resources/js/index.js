// ====== CONFIGURAÇÕES E DADOS ======
const CARS_DATA = [
    {
        id: 1,
        name: "Ferrari",
        model: "F8 Tributo",
        year: 2024,
        price: 3500000,
        speed: 340,
        acceleration: 2.9,
        power: 720,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Vermelho",
        category: "ferrari",
        description: "O mais novo supercarro da Ferrari com tecnologia de ponta e desempenho excepcional."
    },
    {
        id: 2,
        name: "Lamborghini",
        model: "Huracán EVO",
        year: 2024,
        price: 4200000,
        speed: 325,
        acceleration: 2.9,
        power: 640,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Amarelo",
        category: "lamborghini",
        description: "Pura emoção e tecnologia Lamborghini em um supercarro único."
    },
    {
        id: 3,
        name: "Porsche",
        model: "911 Turbo S",
        year: 2024,
        price: 2800000,
        speed: 330,
        acceleration: 2.7,
        power: 650,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Cinza",
        category: "porsche",
        description: "A combinação perfeita entre luxo, conforto e desempenho extremo."
    },
    {
        id: 4,
        name: "McLaren",
        model: "720S",
        year: 2024,
        price: 3800000,
        speed: 341,
        acceleration: 2.8,
        power: 720,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Laranja",
        category: "mclaren",
        description: "Engenharia britânica de ponta com design aerodinâmico revolucionário."
    },
    {
        id: 5,
        name: "Audi",
        model: "R8 V10",
        year: 2024,
        price: 2200000,
        speed: 331,
        acceleration: 3.2,
        power: 620,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Azul",
        category: "audi",
        description: "O supercarro alemão que combina tecnologia quattro com desempenho brutal."
    },
    {
        id: 6,
        name: "BMW",
        model: "M8 Competition",
        year: 2024,
        price: 1800000,
        speed: 305,
        acceleration: 3.2,
        power: 625,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Preto",
        category: "bmw",
        description: "O grand tourer mais potente já produzido pela BMW M."
    },
    {
        id: 7,
        name: "Mercedes",
        model: "AMG GT R",
        year: 2024,
        price: 2100000,
        speed: 318,
        acceleration: 3.6,
        power: 585,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Verde",
        category: "mercedes",
        description: "O esportivo mais radical da Mercedes-AMG com aerodinâmica ativa."
    },
    {
        id: 8,
        name: "Ford",
        model: "Mustang Shelby GT500",
        year: 2024,
        price: 1200000,
        speed: 290,
        acceleration: 3.3,
        power: 760,
        fuel: "Gasolina",
        transmission: "Automática",
        color: "Branco",
        category: "mustang",
        description: "O Mustang mais potente da história com supercharger V8."
    }
];

// ====== VARIÁVEIS GLOBAIS ======
let favorites = JSON.parse(localStorage.getItem('webcars_favorites')) || [];
let currentTheme = localStorage.getItem('webcars_theme') || 'dark';

// ====== ELEMENTOS DOM ======
const elements = {
    // Preloader
    preloader: document.querySelector('.preloader'),
    
    // Header & Navigation
    menuToggle: document.getElementById('menuToggle'),
    navMenu: document.getElementById('navMenu'),
    navLinks: document.querySelectorAll('.nav-link'),
    themeToggle: document.getElementById('themeToggle'),
    favBtn: document.getElementById('favBtn'),
    favCount: document.getElementById('favCount'),
    
    // Hero Section
    counterNumbers: document.querySelectorAll('.counter-number'),
    searchBtn: document.getElementById('searchBtn'),
    
    // Cars Section
    filterBtns: document.querySelectorAll('.filter-btn'),
    carsGrid: document.getElementById('carsGrid'),
    viewAllBtn: document.getElementById('viewAllBtn'),
    
    // Testimonials
    prevTestimonial: document.getElementById('prevTestimonial'),
    nextTestimonial: document.getElementById('nextTestimonial'),
    testimonialsContainer: document.querySelector('.testimonials-container'),
    
    // Contact Form
    contactForm: document.getElementById('contactForm'),
    
    // Back to Top
    backToTop: document.getElementById('backToTop'),
    
    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.querySelector('.toast-message'),
    
    // Modal
    modalOverlay: null,
    modal: null
};

// ====== FUNÇÕES UTILITÁRIAS ======
function formatPrice(price) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 0
    }).format(price);
}

function showToast(message, duration = 3000) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, duration);
}

// ====== PRELOADER ======
window.addEventListener('load', () => {
    setTimeout(() => {
        elements.preloader.classList.add('fade-out');
        
        // Animar contadores
        elements.counterNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.floor(current);
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }, 2000);
});

// ====== HEADER & NAVEGAÇÃO ======
// Menu Mobile
elements.menuToggle.addEventListener('click', () => {
    elements.navMenu.classList.toggle('active');
    elements.menuToggle.innerHTML = elements.navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Fechar menu ao clicar em link
elements.navLinks.forEach(link => {
    link.addEventListener('click', () => {
        elements.navMenu.classList.remove('active');
        elements.menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        
        // Atualizar link ativo
        elements.navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Alternar tema
elements.themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const icon = elements.themeToggle.querySelector('i');
    
    if (document.body.classList.contains('light-theme')) {
        icon.className = 'fas fa-sun';
        currentTheme = 'light';
    } else {
        icon.className = 'fas fa-moon';
        currentTheme = 'dark';
    }
    
    localStorage.setItem('webcars_theme', currentTheme);
    showToast(`Tema ${currentTheme === 'dark' ? 'escuro' : 'claro'} ativado`);
});

// Aplicar tema salvo
if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    elements.themeToggle.querySelector('i').className = 'fas fa-sun';
}

// ====== FAVORITOS ======
function updateFavCount() {
    elements.favCount.textContent = favorites.length;
    localStorage.setItem('webcars_favorites', JSON.stringify(favorites));
}

function toggleFavorite(carId) {
    const index = favorites.indexOf(carId);
    
    if (index === -1) {
        favorites.push(carId);
        showToast('Carro adicionado aos favoritos!');
    } else {
        favorites.splice(index, 1);
        showToast('Carro removido dos favoritos');
    }
    
    updateFavCount();
    renderCars();
}

function isFavorite(carId) {
    return favorites.includes(carId);
}

// ====== RENDERIZAR CARROS ======
function createCarCard(car) {
    const isFav = isFavorite(car.id);
    
    return `
        <div class="car-card" data-category="${car.category}">
            <div class="car-image">
                <div class="car-badge">NOVO</div>
                <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${car.id})">
                    <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                    <div style="font-size: 4rem; color: ${car.color.toLowerCase()};">
                        <i class="fas fa-car"></i>
                    </div>
                </div>
            </div>
            
            <div class="car-info">
                <div class="car-header">
                    <div class="car-title">
                        <h3>${car.name}</h3>
                        <p class="car-model">${car.model} • ${car.year}</p>
                    </div>
                    <div class="car-price">${formatPrice(car.price)}</div>
                </div>
                
                <div class="car-specs">
                    <div class="spec-item">
                        <span class="spec-value">${car.speed} km/h</span>
                        <span class="spec-label">Vel. Máx</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-value">${car.acceleration}s</span>
                        <span class="spec-label">0-100 km/h</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-value">${car.power} HP</span>
                        <span class="spec-label">Potência</span>
                    </div>
                </div>
                
                <div class="car-actions">
                    <button class="btn-details" onclick="showCarDetails(${car.id})">
                        <i class="fas fa-info-circle"></i> Detalhes
                    </button>
                    <button class="btn-test-drive" onclick="showToast('Test drive agendado para o ${car.name} ${car.model}!')">
                        <i class="fas fa-calendar-alt"></i> Test Drive
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderCars(filter = 'all') {
    elements.carsGrid.innerHTML = '';
    
    const filteredCars = filter === 'all' 
        ? CARS_DATA 
        : CARS_DATA.filter(car => car.category === filter);
    
    filteredCars.forEach(car => {
        elements.carsGrid.innerHTML += createCarCard(car);
    });
}

// ====== FILTROS DE CARROS ======
elements.filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remover active de todos os botões
        elements.filterBtns.forEach(b => b.classList.remove('active'));
        
        // Adicionar active ao botão clicado
        btn.classList.add('active');
        
        // Filtrar carros
        const filter = btn.getAttribute('data-filter');
        renderCars(filter);
    });
});

// ====== BUSCAR CARROS ======
elements.searchBtn.addEventListener('click', () => {
    const brand = document.getElementById('brandSelect').value;
    const speed = document.getElementById('speedSelect').value;
    const price = document.getElementById('priceSelect').value;
    
    let message = 'Buscando carros...';
    
    if (brand) message += ` Marca: ${brand}`;
    if (speed) message += ` Velocidade: +${speed}km/h`;
    if (price) message += ` Preço: até ${formatPrice(price)}`;
    
    showToast(message);
    
    // Simular busca
    setTimeout(() => {
        showToast(`${Math.floor(Math.random() * 5) + 1} carros encontrados!`);
    }, 1500);
});

// ====== TESTEMUNHOS ======
let testimonialIndex = 0;

elements.prevTestimonial.addEventListener('click', () => {
    testimonialIndex = Math.max(testimonialIndex - 1, 0);
    scrollTestimonials();
});

elements.nextTestimonial.addEventListener('click', () => {
    testimonialIndex = Math.min(testimonialIndex + 1, 2);
    scrollTestimonials();
});

function scrollTestimonials() {
    const cardWidth = document.querySelector('.testimonial-card').offsetWidth + 32; // 32px gap
    elements.testimonialsContainer.scrollTo({
        left: testimonialIndex * cardWidth,
        behavior: 'smooth'
    });
}

// ====== FORMULÁRIO DE CONTATO ======
elements.contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simular envio
    showToast('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    
    // Resetar formulário
    elements.contactForm.reset();
    
    // Simular delay de envio
    setTimeout(() => {
        showToast('Nossa equipe já recebeu sua mensagem!');
    }, 1000);
});

// ====== SCROLL ANIMAÇÕES ======
// Back to Top
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        elements.backToTop.classList.add('visible');
    } else {
        elements.backToTop.classList.remove('visible');
    }
    
    // Atualizar link ativo na navegação
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            elements.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

elements.backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ====== MODAL DE DETALHES ======
function showCarDetails(carId) {
    const car = CARS_DATA.find(c => c.id === carId);
    if (!car) return;
    
    // Criar modal se não existir
    if (!elements.modalOverlay) {
        createModal();
    }
    
    // Preencher modal com dados do carro
    elements.modal.innerHTML = `
        <button class="modal-close" onclick="closeModal()">
            <i class="fas fa-times"></i>
        </button>
        <h2 class="modal-title">${car.name} ${car.model}</h2>
        <div class="modal-content">
            <p><strong>Ano:</strong> ${car.year}</p>
            <p><strong>Preço:</strong> ${formatPrice(car.price)}</p>
            <p><strong>Velocidade máxima:</strong> ${car.speed} km/h</p>
            <p><strong>Aceleração (0-100 km/h):</strong> ${car.acceleration}s</p>
            <p><strong>Potência:</strong> ${car.power} HP</p>
            <p><strong>Combustível:</strong> ${car.fuel}</p>
            <p><strong>Câmbio:</strong> ${car.transmission}</p>
            <p><strong>Cor:</strong> ${car.color}</p>
            <p style="margin-top: 1rem;">${car.description}</p>
        </div>
        <div class="modal-actions">
            <button class="btn-details" onclick="closeModal()">Fechar</button>
            <button class="btn-test-drive" onclick="showToast('Test drive agendado para o ${car.name} ${car.model}!'); closeModal();">
                Agendar Test Drive
            </button>
        </div>
    `;
    
    // Mostrar modal
    elements.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function createModal() {
    elements.modalOverlay = document.createElement('div');
    elements.modalOverlay.className = 'modal-overlay';
    
    elements.modal = document.createElement('div');
    elements.modal.className = 'modal';
    
    elements.modalOverlay.appendChild(elements.modal);
    document.body.appendChild(elements.modalOverlay);
    
    // Fechar modal ao clicar fora
    elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.modalOverlay) {
            closeModal();
        }
    });
}

function closeModal() {
    if (elements.modalOverlay) {
        elements.modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ====== INICIALIZAÇÃO ======
document.addEventListener('DOMContentLoaded', () => {
    // Renderizar carros
    renderCars();
    
    // Atualizar contador de favoritos
    updateFavCount();
    
    // Inicializar tema
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
        elements.themeToggle.querySelector('i').className = 'fas fa-sun';
    }
    
    // View All Button
    elements.viewAllBtn.addEventListener('click', () => {
        elements.filterBtns.forEach(btn => btn.classList.remove('active'));
        elements.filterBtns[0].classList.add('active');
        renderCars('all');
        window.scrollTo({ top: elements.carsGrid.offsetTop - 100, behavior: 'smooth' });
        showToast('Mostrando todos os carros disponíveis');
    });
    
    // Inicializar tooltips
    const tooltipElements = document.querySelectorAll('[title]');
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = e.target.getAttribute('title');
            document.body.appendChild(tooltip);
            
            const rect = e.target.getBoundingClientRect();
            tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
            
            e.target._tooltip = tooltip;
        });
        
        el.addEventListener('mouseleave', (e) => {
            if (e.target._tooltip) {
                e.target._tooltip.remove();
                e.target._tooltip = null;
            }
        });
    });
    
    // Adicionar estilo para tooltips
    const tooltipStyle = document.createElement('style');
    tooltipStyle.textContent = `
        .tooltip {
            position: fixed;
            background: var(--bg-secondary);
            color: var(--text-primary);
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 12px;
            z-index: 10000;
            pointer-events: none;
            border: 1px solid var(--border);
            box-shadow: var(--shadow);
            white-space: nowrap;
        }
    `;
    document.head.appendChild(tooltipStyle);
});

// ====== ANIMAÇÕES DE SCROLL REVEAL ======
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.process-step, .car-card, .testimonial-card').forEach(el => {
    observer.observe(el);
});

// Adicionar CSS para animações
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .process-step,
    .car-card,
    .testimonial-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .process-step.animate-in,
    .car-card.animate-in,
    .testimonial-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .process-step:nth-child(2) { transition-delay: 0.1s; }
    .process-step:nth-child(3) { transition-delay: 0.2s; }
    .process-step:nth-child(4) { transition-delay: 0.3s; }
`;
document.head.appendChild(animationStyle);