import { useState } from 'react';
import ProductItem from './ProductItem';

export default function ProductList({ products }) {
  const [filter, setFilter] = useState('');

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h1>List of products</h1>
      <label>
        Filter by product title: 
        <input type="text" value={filter} onChange={handleFilterChange} />
      </label>
      <ul style={{ textAlign: 'left' }}>
        {filteredProducts.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </ul>
    </div>
  );
}