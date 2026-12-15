const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


let farms = [
  {
    id: 1, price: 85000,
    location: 'Kyiv Region',
    type: 'Livestock farm',
    description: 'A new chapter near the capital.',
    animals: 150,
    fanPower: 2000,
    lastUpdated: '2 mins ago'
  },
  {
    id: 2, price: 125000,
    location: 'Lviv Region',
    type: 'Livestock farm',
    description: 'Space for your next big idea.',
    animals: 300,
    fanPower: 3500,
    lastUpdated: '1 hr ago'
  },
  {
    id: 3, price: 64000,
    location: 'Odesa Region',
    type: 'Livestock farm',
    description: 'Discover the possibilities of the south.',
    animals: 80,
    fanPower: 1200,
    lastUpdated: '5 mins ago'
  },
  {
    id: 4, price: 158000,
    location: 'Kharkiv Region',
    type: 'Livestock farm',
    description: 'More room for a growing operation.',
    animals: 420,
    fanPower: 4000,
    lastUpdated: 'just now'
  }
];

let nextId = 5;

app.get('/api/farms', (req, res) => {
  const { search = '', herd, power } = req.query;
  const query = String(search).trim().toLowerCase();
  const filtered = farms.filter(farm => {
    if (herd === 'small' && farm.animals >= 200) return false;
    if (herd === 'large' && farm.animals < 200) return false;
    if (power === 'low' && farm.fanPower >= 3000) return false;
    if (power === 'high' && farm.fanPower < 3000) return false;
    return [farm.location, farm.type, farm.description].some(text =>
      text.toLowerCase().includes(query)
    );
  });
  res.json(filtered);
});

app.get('/api/farms/:id', (req, res) => {
  const farmId = Number(req.params.id);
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
    price: Number(req.body.price) || 75000,
    type: 'Livestock farm',
    description: '',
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
  console.log(`Farm API listening at http://localhost:${PORT}/api/farms`);
});
