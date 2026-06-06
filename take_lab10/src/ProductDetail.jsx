import { useParams, Link } from 'react-router-dom';

export default function ProductDetail({ products }) {
  const { id } = useParams();

  const filteredProductList = products.filter(p => p.id === Number(id));

  if (filteredProductList.length === 0) {
    return null;
  }

  const product = filteredProductList[0];

  return (
    <div>
      <h1>{product.title}</h1>
      <p>
        Category: {product.category}<br/>
        Brand: {product.brand}<br/>
        Description: {product.description}<br/>
        Price: ${product.price}
      </p>
      <img src={product.thumbnail} alt={product.title} />
      <br/><br/>
      <Link to="/">Powrót do listy produktów</Link>
    </div>
  );
}