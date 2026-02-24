
import { Restaurant } from "../model/Restaurant";
import { MenuItem } from "../model/MenuItem";

// Mock Data
const MOCK_RESTAURANTS = [
  {
    id: 'res-1',
    name: 'The Burger Joint',
    description: 'Juicy American burgers and crispy fries.',
    rating: 4.5,
    deliveryTime: '20-30 min',
    openingTime: '10:00 AM',
    closingTime: '11:00 PM',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80',
    address: '123 Burger Lane, Foodville',
    menu: [
      { id: 'm1', name: 'Classic Cheeseburger', description: 'Beef patty with cheddar cheese', price: 12.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', category: 'Burgers' },
      { id: 'm2', name: 'Truffle Fries', description: 'Crispy fries with truffle oil', price: 5.99, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500', category: 'Sides' },
    ]
  },
  {
    id: 'res-2',
    name: 'Pasta Palace',
    description: 'Authentic Italian pasta and wood-fired pizza.',
    rating: 4.8,
    deliveryTime: '30-45 min',
    openingTime: '11:00 AM',
    closingTime: '10:00 PM',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=800&q=80',
    address: '456 Italian Way, Foodville',
    menu: [
      { id: 'm3', name: 'Margherita Pizza', description: 'Fresh basil and mozzarella', price: 14.50, image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?w=500', category: 'Pizza' },
      { id: 'm4', name: 'Fettuccine Alfredo', description: 'Creamy white sauce with parmesan', price: 16.00, image: 'https://images.unsplash.com/photo-1645112481338-316279f1ec71?w=500', category: 'Pasta' },
    ]
  },
  {
    id: 'res-3',
    name: 'Sushi Zen',
    description: 'Fresh sushi rolls and Japanese delicacies.',
    rating: 4.7,
    deliveryTime: '25-40 min',
    openingTime: '12:00 PM',
    closingTime: '10:00 PM',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
    address: '789 Zen Garden, Foodville',
    menu: [
      { id: 'm5', name: 'Salmon Nigiri', description: '2 pieces of fresh salmon', price: 8.00, image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500', category: 'Sushi' },
      { id: 'm6', name: 'Dragon Roll', description: 'Eel and cucumber topped with avocado', price: 15.00, image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=500', category: 'Sushi' },
    ]
  }
];

export const RestaurantService = {
  getAll: async () => {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => resolve([...MOCK_RESTAURANTS]), 500);
    });
  },

  getById: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_RESTAURANTS.find(r => r.id === id));
      }, 300);
    });
  },

  search: async (query) => {
    const q = query.toLowerCase();
    return MOCK_RESTAURANTS.filter(r => 
      r.name.toLowerCase().includes(q) || 
      r.description.toLowerCase().includes(q) ||
      r.menu.some(m => m.name.toLowerCase().includes(q))
    );
  }
};
