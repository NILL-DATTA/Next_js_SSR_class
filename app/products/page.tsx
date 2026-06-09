import { redis } from "@/lib/redis";
import axios from "axios";
import RestaurantCard from "../add/page";
import { Product } from "@/typeScript/prodcut.type";
import { getProducts } from "@/api/products/products";

export default async function ProductsPage() {
  const data = await getProducts();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>
      {data.products.map((product: Product) => (
        <div
          key={product.id}
          style={{
            marginBottom: "20px",
            border: "1px solid #ddd",
            padding: "10px",
          }}
        >
          <RestaurantCard restaurant={product} />

          <img src={product.thumbnail} width={100} alt={product.title} />

          <h3>{product.title}</h3>

          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}
