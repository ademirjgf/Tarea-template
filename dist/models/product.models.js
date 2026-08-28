import { pool } from "../config/db.js";
export const getAllProducts = async () => {
    const result = await pool.query("SELECT * FROM products ORDER BY id");
    return result.rows;
};
//# sourceMappingURL=product.models.js.map