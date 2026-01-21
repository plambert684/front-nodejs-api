export default function ProductCard({ product, onLike }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      margin: "10px",
      padding: "10px"
    }}>
      <h3>{product.name}</h3>
      <p>Prix: {product.price} €</p>
      <p>Likes: {product.likes}</p>
      <button onClick={() => onLike(product.id)}>
        Like
      </button>
    </div>
  );
}
