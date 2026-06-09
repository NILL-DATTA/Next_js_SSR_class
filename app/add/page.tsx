"use client";

import { addToCart } from "@/redux/slice/cartSlice";
import { useDispatch } from "react-redux";

export default function RestaurantCard({
  restaurant,
}: any) {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>{restaurant.title}</h2>

      <button
        onClick={() =>
          dispatch(addToCart(restaurant))
        }
      >
        Add To Cart
      </button>
    </div>
  );
}