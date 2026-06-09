"use client";

import { useSelector } from "react-redux";

export default function CartPage() {
  const items = useSelector((state: any) => state.cart.items);

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>🛒 My Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div style={{ display: "grid", gap: "15px" }}>
          {items.map((item: any) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "15px",
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: "10px",
                alignItems: "center",
              }}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />

              <div>
                <h3 style={{ margin: 0 }}>{item.title}</h3>

                <p style={{ margin: "5px 0" }}>💲 {item.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
