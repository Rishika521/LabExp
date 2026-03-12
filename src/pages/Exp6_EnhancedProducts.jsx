import { useEffect, useState } from "react";

let cache = null;   // simple in-memory cache

function Exp6() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchProducts = async () => {

      // check cache
      if (cache) {
        setProducts(cache);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();

        cache = data.products;   // store in cache
        setProducts(data.products);

      } catch (err) {
        console.log("Error fetching products", err);
      }

      setLoading(false);
    };

    fetchProducts();

  }, []);

  return (
    <div>

      <h2>Enhanced Product Listing</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : (

        <div className="product-grid">

          {products.slice(0,8).map((p) => (

            <div className="product-card" key={p.id}>

              <img
                src={p.thumbnail}
                alt={p.title}
                className="product-img"
              />

              <h3>{p.title}</h3>

              <p className="price">${p.price}</p>

              <p className="category">{p.category}</p>

              <p className="rating">⭐ {p.rating}</p>

              <button className="btn">View Product</button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Exp6;
