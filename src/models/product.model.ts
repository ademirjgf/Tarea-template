import { pool } from "../config/db.js";

export interface Product {
  id: number;
  name: string;
  description: string | null;
  current_price: number;
}

export const getAllProducts = async (): Promise<Product[]> => {
  const result = await pool.query("SELECT * FROM products ORDER BY id");

  return result.rows;
};
