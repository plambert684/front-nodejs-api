import { useEffect, useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5001/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const likeProduct = async (id) => {
    const res = await fetch(
      `http://localhost:5001/api/products/${id}/like`,
      { method: "POST" }
    );
    const updated = await res.json();

    setProducts(products.map(p =>
      p.id === updated.id ? updated : p
    ));
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <>
      <Header />
      <ProductList products={products} onLike={likeProduct} />
    </>
  );
}
