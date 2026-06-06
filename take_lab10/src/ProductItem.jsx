import { Link } from 'react-router-dom';

export default function ProductItem({ product }) {
  return (
    <li>
      <Link to={`/details/${product.id}`}>{product.title}</Link> ({product.brand})
    </li>
  );
}