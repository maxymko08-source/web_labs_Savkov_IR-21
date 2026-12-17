// ==========================================
// MOCK DATA (Вимога Lab 3: масив об'єктів)
// ==========================================
let farms = [
    { id: 1, location: "Kyiv Region", animalsCount: 150, fanPower: 2000 },
    { id: 2, location: "Lviv Region", animalsCount: 300, fanPower: 3500 },
    { id: 3, location: "Odesa Region", animalsCount: 80, fanPower: 1200 },
    { id: 4, location: "Kharkiv Region", animalsCount: 420, fanPower: 4000 }
];

// ==========================================
// DOM ELEMENTS (Вимога Lab 3: нативні методи DOM)
// ==========================================
const viewSection = document.getElementById('view-section');
const formSection = document.getElementById('form-section');
const farmList = document.getElementById('farm-list');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const totalAnimalsSpan = document.getElementById('total-animals');

const navViewBtn = document.getElementById('nav-view');
const navCreateBtn = document.getElementById('nav-create');

const farmForm = document.getElementById('farm-form');
const formTitle = document.getElementById('form-title');
const farmIdInput = document.getElementById('farm-id');
const locationInput = document.getElementById('location');
const animalsCountInput = document.getElementById('animalsCount');
const fanPowerInput = document.getElementById('fanPower');
const cancelBtn = document.getElementById('cancel-btn');

const modal = document.getElementById('modal');
const modalMessage = document.getElementById('modal-message');
const modalClose = document.getElementById('modal-close');

// ==========================================
// APP STATE
// ==========================================
let currentSearch = '';
let currentSort = '';
let isEditing = false;

// ==========================================
// ІНІЦІАЛІЗАЦІЯ
// ==========================================
function init() {
    renderFarms();
    
    // Події навігації (перемикання SPA)
    navViewBtn.addEventListener('click', showViewSection);
    navCreateBtn.addEventListener('click', showCreateForm);
    cancelBtn.addEventListener('click', showViewSection);
    
    // Події елементів керування (пошук, сортування)
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderFarms();
    });
    
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderFarms();
    });
    
    // Подія форми
    farmForm.addEventListener('submit', handleFormSubmit);
    
    // Події модального вікна (Бонус)
    modalClose.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// ==========================================
// ЛОГІКА РЕНДЕРУ (Lab 3)
// ==========================================
function renderFarms() {
    // 1. ПОШУК: Використовуємо метод filter()
    let processedFarms = farms.filter(farm => 
        farm.location.toLowerCase().includes(currentSearch.toLowerCase())
    );
    
    // 2. СОРТУВАННЯ: Використовуємо метод sort()
    if (currentSort === 'animalsCount') {
        processedFarms.sort((a, b) => a.animalsCount - b.animalsCount);
    } else if (currentSort === 'fanPower') {
        processedFarms.sort((a, b) => a.fanPower - b.fanPower);
    }
    
    // 3. ПІДРАХУНОК: Використовуємо метод reduce()
    const totalAnimals = processedFarms.reduce((sum, farm) => sum + farm.animalsCount, 0);
    totalAnimalsSpan.textContent = totalAnimals;
    
    // Очищаємо поточний список
    farmList.innerHTML = '';
    
    // 4. ВІДОБРАЖЕННЯ: Використовуємо map() та insertAdjacentHTML()
    const farmCardsHTML = processedFarms.map(farm => `
        <div class="farm-card">
            <h3>${farm.location}</h3>
            <p>Тварин: ${farm.animalsCount}</p>
            <p>Вентилятори: ${farm.fanPower} Вт</p>
            <div class="card-actions">
                <button onclick="editFarm(${farm.id})">Редагувати</button>
            </div>
        </div>
    `).join('');
    
    farmList.insertAdjacentHTML('beforeend', farmCardsHTML);
}

// ==========================================
// ЛОГІКА НАВІГАЦІЇ (SPA)
// ==========================================
function showViewSection() {
    viewSection.classList.remove('hidden');
    formSection.classList.add('hidden');
    farmForm.reset();
    isEditing = false;
    renderFarms();
}

function showCreateForm() {
    viewSection.classList.add('hidden');
    formSection.classList.remove('hidden');
    formTitle.textContent = 'Додати нову ферму';
    farmForm.reset();
    isEditing = false;
}

// ==========================================
// ЛОГІКА CRUD (Lab 4)
// ==========================================

// Викликається з інлайн-обробника в HTML-картці
window.editFarm = function(id) {
    const farm = farms.find(f => f.id === id);
    if (!farm) return;
    
    viewSection.classList.add('hidden');
    formSection.classList.remove('hidden');
    formTitle.textContent = 'Редагувати ферму';
    
    // Заповнюємо форму даними
    farmIdInput.value = farm.id;
    locationInput.value = farm.location;
    animalsCountInput.value = farm.animalsCount;
    fanPowerInput.value = farm.fanPower;
    
    isEditing = true;
}

function handleFormSubmit(e) {
    e.preventDefault(); // Запобігаємо перезавантаженню сторінки
    
    const location = locationInput.value.trim();
    const animalsCount = parseInt(animalsCountInput.value, 10);
    const fanPower = parseInt(fanPowerInput.value, 10);
    
    // JS ВАЛІДАЦІЯ (Вимога Lab 4)
    if (!location) {
        showModal('Помилка: Локація є обов\'язковою!');
        return;
    }
    if (isNaN(animalsCount) || animalsCount < 0) {
        showModal('Помилка: Кількість тварин має бути додатним числом!');
        return;
    }
    if (isNaN(fanPower) || fanPower < 0) {
        showModal('Помилка: Потужність має бути додатним числом!');
        return;
    }
    
    // Збереження даних (Create/Edit)
    if (isEditing) {
        const id = parseInt(farmIdInput.value, 10);
        const index = farms.findIndex(f => f.id === id);
        if (index !== -1) {
            farms[index] = { id, location, animalsCount, fanPower };
            showModal('Успіх: Ферму оновлено!');
        }
    } else {
        const newId = farms.length > 0 ? Math.max(...farms.map(f => f.id)) + 1 : 1;
        farms.push({ id: newId, location, animalsCount, fanPower });
        showModal('Успіх: Нову ферму додано!');
    }
    
    // Повертаємось на екран перегляду
    showViewSection();
}

// ==========================================
// МОДАЛЬНЕ ВІКНО (Бонусне завдання)
// ==========================================
function showModal(message) {
    modalMessage.textContent = message;
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
}

// Запуск додатку
init();
