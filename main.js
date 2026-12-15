let farms = [
    { id: 1, location: "Kyiv Region", animalsCount: 150, fanPower: 2000, updated: "2 mins ago" },
    { id: 2, location: "Lviv Region", animalsCount: 300, fanPower: 3500, updated: "1 hr ago" },
    { id: 3, location: "Odesa Region", animalsCount: 80, fanPower: 1200, updated: "5 mins ago" },
    { id: 4, location: "Kharkiv Region", animalsCount: 420, fanPower: 4000, updated: "just now" }
];

let isEditing = false;
let editId = null;
let searchQuery = '';
let sortBy = '';

const escapeHTML = (str) => {
    return str.replace(/[&<>'"]/g, tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag]));
};

function getDisplayedFarms() {
    let result = [...farms];

    if (searchQuery) {
        result = result.filter(farm => farm.location.toLowerCase().includes(searchQuery));
    }

    if (sortBy === 'animalsCount') {
        result.sort((a, b) => b.animalsCount - a.animalsCount);
    } else if (sortBy === 'fanPower') {
        result.sort((a, b) => b.fanPower - a.fanPower);
    }

    return result;
}

function renderFarms() {
    const list = document.getElementById('farm-list');
    const farmsToShow = getDisplayedFarms();
    
    const cardsHTML = farmsToShow.map(farm => `
        <div class="animal-card">
            <div class="card-img-placeholder">Farm 235x180</div>
            <div class="card-content">
                <h3>${escapeHTML(farm.location)}</h3>
                <p>Animals: <strong>${farm.animalsCount}</strong></p>
                <p>Fan Power: <strong>${farm.fanPower} W</strong></p>
                <div class="card-meta">Last updated ${escapeHTML(farm.updated)}</div>
                <div class="card-actions">
                    <button class="btn-edit" data-action="edit" data-id="${farm.id}">Edit</button>
                    <button class="btn-remove" data-action="remove" data-id="${farm.id}">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    list.innerHTML = cardsHTML;
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const location = document.getElementById('location').value.trim();
    const animalsCount = parseInt(document.getElementById('animalsCount').value, 10);
    const fanPower = parseInt(document.getElementById('fanPower').value, 10);
    
    if (!location) return showModal('Error: Location is required!');
    if (isNaN(animalsCount) || animalsCount < 0) return showModal('Error: Invalid animals count!');
    if (isNaN(fanPower) || fanPower < 0) return showModal('Error: Invalid fan power!');
    
    if (isEditing) {
        const index = farms.findIndex(f => f.id === editId);
        if (index !== -1) {
            farms[index].location = location;
            farms[index].animalsCount = animalsCount;
            farms[index].fanPower = fanPower;
            farms[index].updated = "just now";
            showModal('Success: Farm updated!');
        }
    } else {
        const newId = farms.length > 0 ? Math.max(...farms.map(f => f.id)) + 1 : 1;
        farms.push({ id: newId, location, animalsCount, fanPower, updated: "just now" });
        showModal('Success: New farm added!');
    }
    
    showViewSection();
}

function handleListClick(event) {
    const button = event.target.closest('button');
    if (!button) return;

    const id = parseInt(button.dataset.id, 10);
    const action = button.dataset.action;

    if (action === 'edit') {
        const farm = farms.find(f => f.id === id);
        if (farm) showCreateForm(farm);
    } else if (action === 'remove') {
        farms = farms.filter(f => f.id !== id);
        renderFarms();
        showModal('Farm removed successfully!');
    }
}

function showViewSection() {
    document.getElementById('view-section').classList.remove('hidden');
    document.getElementById('form-section').classList.add('hidden');
    
    document.getElementById('nav-view').classList.add('active');
    document.getElementById('nav-create').classList.remove('active');
    
    document.getElementById('farm-form').reset();
    isEditing = false;
    editId = null;
    renderFarms();
}

function showCreateForm(farmToEdit = null) {
    document.getElementById('view-section').classList.add('hidden');
    document.getElementById('form-section').classList.remove('hidden');
    
    document.getElementById('nav-view').classList.remove('active');
    document.getElementById('nav-create').classList.add('active');
    
    if (farmToEdit) {
        isEditing = true;
        editId = farmToEdit.id;
        document.getElementById('form-title').textContent = 'Edit Farm';
        document.getElementById('location').value = farmToEdit.location;
        document.getElementById('animalsCount').value = farmToEdit.animalsCount;
        document.getElementById('fanPower').value = farmToEdit.fanPower;
    } else {
        isEditing = false;
        editId = null;
        document.getElementById('form-title').textContent = 'Create Farm';
        document.getElementById('farm-form').reset();
    }
}

function showModal(message) {
    document.getElementById('modal-message').textContent = message;
    document.getElementById('modal').classList.remove('hidden');
}

function init() {
    document.getElementById('nav-view').addEventListener('click', showViewSection);
    document.getElementById('nav-create').addEventListener('click', () => showCreateForm());
    document.getElementById('cancel-btn').addEventListener('click', showViewSection);
    
    document.getElementById('search-btn').addEventListener('click', () => {
        searchQuery = document.getElementById('search-input').value.toLowerCase().trim();
        renderFarms();
    });
    
    document.getElementById('clear-btn').addEventListener('click', () => {
        document.getElementById('search-input').value = '';
        searchQuery = '';
        renderFarms();
    });
    
    document.getElementById('sort-select').addEventListener('change', (event) => {
        sortBy = event.target.value;
        renderFarms();
    });
    
    document.getElementById('count-btn').addEventListener('click', () => {
        const total = getDisplayedFarms().reduce((sum, farm) => sum + farm.animalsCount, 0);
        document.getElementById('total-animals').textContent = total;
    });
    
    document.getElementById('farm-form').addEventListener('submit', handleFormSubmit);
    
    document.getElementById('farm-list').addEventListener('click', handleListClick);
    
    const modal = document.getElementById('modal');
    document.getElementById('modal-close').addEventListener('click', () => modal.classList.add('hidden'));
    window.addEventListener('click', (event) => {
        if (event.target === modal) modal.classList.add('hidden');
    });

    renderFarms();
}

init();