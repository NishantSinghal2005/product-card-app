function productcard({ name, price, inStock }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p className="price">₹{price}</p>

      <span className={inStock ? "stock in" : "stock out"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>

      <button disabled={!inStock}>
        Add to Cart
      </button>
    </div>
  );
}

export default productcard;