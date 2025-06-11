const db = require("../config/db.config");

const RentalCondition = {};

// Get all items by category
RentalCondition.getByCategory = async (category) => {
  const [rows] = await db.execute(
    "SELECT id, item FROM rental_conditions WHERE category = ? ORDER BY id ASC",
    [category]
  );
  return rows;
};

// Add item
RentalCondition.addItem = async (category, item) => {
  const [result] = await db.execute(
    "INSERT INTO rental_conditions (category, item) VALUES (?, ?)",
    [category, item]
  );
  return { id: result.insertId, item };
};

// Update item
RentalCondition.updateItem = async (id, item) => {
  await db.execute(
    "UPDATE rental_conditions SET item = ? WHERE id = ?",
    [item, id]
  );
};

// Delete item
RentalCondition.deleteItem = async (id) => {
  await db.execute(
    "DELETE FROM rental_conditions WHERE id = ?",
    [id]
  );
};

module.exports = RentalCondition; 