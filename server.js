const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

let farms = [
  {
    id: 1,
    location: 'Kyiv Region',
    animals: 150,
    fanPower: 2000,
    lastUpdated: '2 mins ago'
  },
  {
    id: 2,
    location: 'Lviv Region',
    animals: 300,
    fanPower: 3500,
    lastUpdated: '1 hr ago'
  },
  {
    id: 3,
    location: 'Odesa Region',
    animals: 80,
    fanPower: 1200,
    lastUpdated: '5 mins ago'
  },
  {
    id: 4,
    location: 'Kharkiv Region',
    animals: 420,
    fanPower: 4000,
    lastUpdated: 'just now'
  }
];

let nextId = 5;

app.get('/api/farms', (req, res) => {
  const { search } = req.query;

  if (search) {
    const searchLower = search.toLowerCase();
    const filtered = farms.filter(farm => 
      farm.location.toLowerCase().includes(searchLower)
    );
    return res.json(filtered);
  }

  res.json(farms);
});

app.get('/api/farms/:id', (req, res) => {
  const farmId = parseInt(req.params.id, 10);
  const farm = farms.find(f => f.id === farmId);

  if (!farm) {
    return res.status(404).json({ message: 'Ферму не знайдено' });
  }

  res.json(farm);
});

app.post('/api/farms', (req, res) => {
  const { location, animals, fanPower } = req.body;

  if (!location || location.trim() === '') {
    return res.status(400).json({ message: 'Поле "Location" є обов\'язковим' });
  }

  const newFarm = {
    id: nextId++,
    location: location.trim(),
    animals: Number(animals) || 0,
    fanPower: Number(fanPower) || 0,
    lastUpdated: 'just now'
  };

  farms.push(newFarm);
  res.status(201).json(newFarm);
});

app.put('/api/farms/:id', (req, res) => {
  const farmId = parseInt(req.params.id, 10);
  const farmIndex = farms.findIndex(f => f.id === farmId);

  if (farmIndex === -1) {
    return res.status(404).json({ message: 'Ферму не знайдено' });
  }

  const { location, animals, fanPower } = req.body;

  if (location !== undefined && location.trim() === '') {
    return res.status(400).json({ message: 'Назва локації не може бути порожньою' });
  }

  farms[farmIndex] = {
    ...farms[farmIndex],
    ...(location !== undefined && { location: location.trim() }),
    ...(animals !== undefined && { animals: Number(animals) }),
    ...(fanPower !== undefined && { fanPower: Number(fanPower) }),
    lastUpdated: 'just now'
  };

  res.json(farms[farmIndex]);
});

app.delete('/api/farms/:id', (req, res) => {
  const farmId = parseInt(req.params.id, 10);
  const farmIndex = farms.findIndex(f => f.id === farmId);

  if (farmIndex === -1) {
    return res.status(404).json({ message: 'Ферму не знайдено' });
  }

  const deletedFarm = farms.splice(farmIndex, 1)[0];
  res.json({ message: 'Ферму успішно видалено', farm: deletedFarm });
});

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(` Сервер Farm Manager запущено на порті: ${PORT}`);
  console.log(` Головна сторінка: http://localhost:${PORT}`);
  console.log(` API ендпоінт:     http://localhost:${PORT}/api/farms`);
  console.log(`=================================================`);
});
