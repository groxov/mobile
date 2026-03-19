const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const products = [
  { 
    id: '1', 
    title: 'Parlor\nPalm', 
    price: 150,
    image: 'https://images.unsplash.com/photo-1597055181308-b11119eb4a31?q=80&w=400&auto=format&fit=crop',
    isGift: false 
  },
  { 
    id: '2', 
    title: 'Large Snake\nLaurentii', 
    price: 200,
    image: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=400&auto=format&fit=crop',
    isGift: false 
  },
  { 
    id: '3', 
    title: 'A Gift They\nActually Want', 
    price: 50,
    image: null,
    isGift: true 
  },
  { 
    id: '4', 
    title: 'Marble Queen\nPothos', 
    price: 120,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d40?q=80&w=400&auto=format&fit=crop',
    isGift: false 
  },
  { 
    id: '5', 
    title: 'Echeveria', 
    price: 80,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=400&auto=format&fit=crop',
    isGift: false 
  }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});