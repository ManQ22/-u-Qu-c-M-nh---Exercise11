import { useState } from 'react';

function SearchFilter() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const items = ['React', 'NodeJs', 'MongoDB', 'Express', 'Angular', 'VueJs'];

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ textAlign: 'center', marginTop: '40px', fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: '24px', marginBottom: '15px' }}>
        <label htmlFor="search-input">Search: </label>
        <input
          id="search-input"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '300px', padding: '5px', fontSize: '18px', marginLeft: '10px' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
        {filteredItems.map((item, index) => (
          <div key={index} style={{ fontSize: '26px', color: '#1a1a1a' }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchFilter;