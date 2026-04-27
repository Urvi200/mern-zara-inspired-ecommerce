export default function ProductCard({ product }) {
  return (
    <div>
      <img src={product.image} className="w-full h-64 object-cover"/>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
    </div>
  );
}