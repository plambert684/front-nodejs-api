import ProductCard from "./ProductCard";

export default function ProductList({ products, onLike }) {
  return (
    <div>
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          onLike={onLike}
        />
      ))}
    </div>
  );
}
