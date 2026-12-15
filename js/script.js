const API_URL = 'http://localhost:5000/api/farms';

let allFarms = [];
let currentFilter = '';
let currentSort = 'none';

const tabMyFarms = document.getElementById('tab-my-farms');
const tabCreateFarm = document.getElementById('tab-create-farm');
const farmsView = document.getElementById('farms-view');
const formView = document.getElementById('form-view');
const farmsGrid = document.getElementById('farms-grid');

const farmForm = document.getElementById('farm-form');
const formTitle = document.getElementById('form-title');
const farmIdInput = document.getElementById('farm-id');
const farmLocationInput = document.getElementById('farm-location');
const farmAnimalsInput = document.getElementById('farm-animals');
const farmFanPowerInput = document.getElementById('farm-fan-power');
const cancelBtn = document.getElementById('cancel-btn');

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const clearBtn = document.getElementById('clear-btn');
const sortSelect = document.getElementById('sort-select');
const countBtn = document.getElementById('count-btn');
const totalAnimalsDisplay = document.getElementById('total-animals-display');

async function fetchFarms() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Помилка сервера: ${response.status}`);
    }

    allFarms = await response.json();
    renderFarms();
  } catch (error) {
    console.error('Помилка при завантаженні ферм:', error);
    farmsGrid.innerHTML = `
      <div class="no-farms-message" style="color: #d9534f;">
        Не вдалося підключитися до сервера на порту 5000. Переконайтеся, що сервер запущено (npm start).
      </div>
    `;
  }
}

async function createFarm(farmData) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(farmData)
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || 'Не вдалося створити ферму');
    }

    showMyFarmsTab();
    await fetchFarms();
  } catch (error) {
    console.error('Помилка створення:', error);
    alert(`Помилка: ${error.message}`);
  }
}


async function updateFarm(id, farmData) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(farmData)
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || 'Не вдалося оновити ферму');
    }

    showMyFarmsTab();
    await fetchFarms();
  } catch (error) {
    console.error('Помилка оновлення:', error);
    alert(`Помилка: ${error.message}`);
  }
}


async function deleteFarm(id) {
  const confirmDelete = confirm('Are you sure you want to remove this farm?');
  if (!confirmDelete) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || 'Не вдалося видалити ферму');
    }

    await fetchFarms();
  } catch (error) {
    console.error('Помилка видалення:', error);
    alert(`Помилка: ${error.message}`);
  }
}

function renderFarms() {
  let displayed = allFarms.filter(farm => 
    farm.location.toLowerCase().includes(currentFilter.toLowerCase())
  );

  if (currentSort === 'animals-asc') {
    displayed.sort((a, b) => a.animals - b.animals);
  } else if (currentSort === 'animals-desc') {
    displayed.sort((a, b) => b.animals - a.animals);
  } else if (currentSort === 'fanPower-asc') {
    displayed.sort((a, b) => a.fanPower - b.fanPower);
  } else if (currentSort === 'fanPower-desc') {
    displayed.sort((a, b) => b.fanPower - a.fanPower);
  }

  if (displayed.length === 0) {
    farmsGrid.innerHTML = `
      <div class="no-farms-message">
        ${currentFilter ? 'No farms match your search criteria.' : 'No farms available. Click "Create Farm" to add one!'}
      </div>
    `;
    return;
  }

  farmsGrid.innerHTML = displayed.map(farm => `
    <div class="farm-card" data-id="${farm.id}">
      <div class="farm-card-image">
        Farm 235x180
      </div>
      <div class="farm-card-body">
        <h3 class="farm-title">${escapeHtml(farm.location)}</h3>
        <p class="farm-stat">Animals: <strong>${farm.animals}</strong></p>
        <p class="farm-stat">Fan Power: <strong>${farm.fanPower} W</strong></p>
        <p class="farm-updated">Last updated ${escapeHtml(farm.lastUpdated || 'recently')}</p>
        <div class="farm-actions">
          <button 
            type="button" 
            class="btn-edit" 
            onclick='startEditFarm(${JSON.stringify(farm).replace(/'/g, "&apos;")})'
          >
            Edit
          </button>
          <button 
            type="button" 
            class="btn-remove" 
            onclick="deleteFarm(${farm.id})"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  `).join('');
}


function showMyFarmsTab() {
  tabMyFarms.classList.add('active');
  tabCreateFarm.classList.remove('active');
  farmsView.style.display = 'block';
  formView.style.display = 'none';
  farmForm.reset();
  farmIdInput.value = '';
}

function showCreateFarmTab() {
  tabCreateFarm.classList.add('active');
  tabMyFarms.classList.remove('active');
  farmsView.style.display = 'none';
  formView.style.display = 'block';
  formTitle.textContent = 'Create Farm';
  farmForm.reset();
  farmIdInput.value = '';
  farmLocationInput.focus();
}

function startEditFarm(farm) {
  tabCreateFarm.classList.add('active');
  tabMyFarms.classList.remove('active');
  farmsView.style.display = 'none';
  formView.style.display = 'block';
  formTitle.textContent = `Edit Farm: ${farm.location}`;

  farmIdInput.value = farm.id;
  farmLocationInput.value = farm.location;
  farmAnimalsInput.value = farm.animals;
  farmFanPowerInput.value = farm.fanPower;

  farmLocationInput.focus();
}


function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

tabMyFarms.addEventListener('click', showMyFarmsTab);
tabCreateFarm.addEventListener('click', showCreateFarmTab);
cancelBtn.addEventListener('click', showMyFarmsTab);

farmForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = farmIdInput.value;
  const farmData = {
    location: farmLocationInput.value.trim(),
    animals: parseInt(farmAnimalsInput.value, 10) || 0,
    fanPower: parseInt(farmFanPowerInput.value, 10) || 0
  };

  if (!farmData.location) {
    alert('Please enter farm location');
    return;
  }

  if (id) {
    await updateFarm(id, farmData);
  } else {
    await createFarm(farmData);
  }
});

searchBtn.addEventListener('click', () => {
  currentFilter = searchInput.value.trim();
  renderFarms();
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    currentFilter = searchInput.value.trim();
    renderFarms();
  }
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  currentFilter = '';
  renderFarms();
});

sortSelect.addEventListener('change', (e) => {
  currentSort = e.target.value;
  renderFarms();
});

countBtn.addEventListener('click', () => {
  const displayed = allFarms.filter(farm => 
    farm.location.toLowerCase().includes(currentFilter.toLowerCase())
  );
  const total = displayed.reduce((sum, farm) => sum + (Number(farm.animals) || 0), 0);
  totalAnimalsDisplay.textContent = total;
});

document.addEventListener('DOMContentLoaded', () => {
  fetchFarms();
});
