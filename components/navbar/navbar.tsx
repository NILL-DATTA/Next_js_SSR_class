"use client";

import { useSelector } from "react-redux";

export default function Navbar() {
  const items = useSelector(
    (state: any) => state.cart.items
  );

  return (
    <div>
      Cart ({items.length})
    </div>
  );
}