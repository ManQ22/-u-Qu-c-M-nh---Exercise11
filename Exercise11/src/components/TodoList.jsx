import { useState } from 'react';

function TodoList() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    setItems([...items, inputValue.trim()]);
    setInputValue('');
  };

  const handleDeleteItem = (indexToDelete) => {
    setItems(items.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px', fontFamily: 'sans-serif' }}>
      <form onSubmit={handleAddItem}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ padding: '5px', fontSize: '16px', width: '250px' }}
        />
        <button type="submit" style={{ padding: '5px 10px', fontSize: '16px', marginLeft: '5px' }}>
          Add List
        </button>
      </form>

      <h2>List of Items</h2>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {items.map((item, index) => (
          <li 
            key={index} 
            onClick={() => handleDeleteItem(index)}
            style={{ 
              cursor: 'pointer', 
              fontSize: '18px', 
              margin: '10px 0',
              userSelect: 'none'
            }}
            title="Click to delete"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;