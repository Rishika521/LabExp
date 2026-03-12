import { useEffect, useState } from "react";

function Exp3() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Product List</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="product-grid">
          {products.slice(0, 8).map((product) => (
            <div className="product-card" key={product.id}>
              
              <img
                src={product.thumbnail}
                alt={product.title}
                className="product-img"
              />

              <h3>{product.title}</h3>

              <p className="price">${product.price}</p>

              <p className="category">{product.category}</p>

              <button className="btn">View</button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Exp3;
