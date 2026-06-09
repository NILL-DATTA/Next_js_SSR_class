import { axiosInstance } from "../baseUrl/axios";
import { endPoints } from "../endPoints/endPoints";
import { redis } from "@/lib/redis";

export async function getProducts() {
  const cacheKey = "products";

  const cachedData = await redis.get(cacheKey);

  if (cachedData) {
    console.log("CACHE HIT");
    return cachedData;
  }

  console.log("CACHE MISS");

  // 2. API call (only if cache empty)
  const res = await axiosInstance.get(endPoints.products.list);

  const data = res.data;

  await redis.set(cacheKey, data, {
    ex: 300, // 5 min cache
  });

  return data;
}
