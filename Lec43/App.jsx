// Lec 43 - React Components & Dynamic Lists (App.jsx)

import React, { useState } from 'react';

// Child Component: Item Card
function ItemCard({ item, onDelete }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px 0',
      background: '#fff',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <h3 style={{ margin: '0 0 5px 0', color: '#2563eb' }}>{item.name}</h3>
        <p style={{ margin: '0', color: '#666' }}>Category: {item.category} | Price: ₹{item.price}</p>
      </div>
      <button 
        onClick={() => onDelete(item.id)}
        style={{
          background: '#ef4444',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Delete
      </button>
    </div>
  );
}

// Child Component: Header
function Header({ title }) {
  return (
    <header style={{ textAlign: 'center', marginBottom: '20px' }}>
      <h1 style={{ color: '#1e293b' }}>{title}</h1>
      <p style={{ color: '#64748b' }}>Dynamic List Rendering with React</p>
    </header>
  );
}

// Main App Component
export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: 'Wireless Mouse', category: 'Electronics', price: 799 },
    { id: 2, name: 'Mechanical Keyboard', category: 'Electronics', price: 2499 },
    { id: 3, name: 'Coding Journal Notebook', category: 'Stationery', price: 299 },
    { id: 4, name: 'Ergonomic Desk Mat', category: 'Accessories', price: 499 }
  ]);

  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  // Handle adding new item to dynamic list
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName || !newItemPrice) return;

    const newItem = {
      id: Date.now(),
      name: newItemName,
      category: 'General',
      price: Number(newItemPrice)
    };

    setItems([...items, newItem]);
    setNewItemName('');
    setNewItemPrice('');
  };

  // Handle deleting an item
  const handleDeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', fontFamily: 'Arial, sans-serif', padding: '0 20px' }}>
      <Header title="My React Product List" />

      {/* Form to Add New Item */}
      <form onSubmit={handleAddItem} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Product Name"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          style={{ flex: '2', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
        />
        <input
          type="number"
          placeholder="Price (₹)"
          value={newItemPrice}
          onChange={(e) => setNewItemPrice(e.target.value)}
          style={{ flex: '1', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
        />
        <button
          type="submit"
          style={{ background: '#2563eb', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Add Item
        </button>
      </form>

      {/* Render Dynamic List using array map */}
      <div className="list-container">
        {items.length === 0 ? (
          <p style={{ textAlignment: 'center', color: '#94a3b8' }}>No items in list. Add one above!</p>
        ) : (
          items.map(item => (
            <ItemCard key={item.id} item={item} onDelete={handleDeleteItem} />
          ))
        )}
      </div>
    </div>
  );
}
