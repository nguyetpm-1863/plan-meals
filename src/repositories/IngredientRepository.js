const db = require('../config/database');

class IngredientRepository {
  createBatch(ingredients) {
    return new Promise((resolve, reject) => {
      if (!ingredients || ingredients.length === 0) {
        resolve([]);
        return;
      }

      const sql = `INSERT INTO ingredients (id, recipe_id, name, quantity, unit) VALUES (?, ?, ?, ?, ?)`;
      const stmt = db.prepare(sql);

      let completed = 0;
      let hasError = false;

      ingredients.forEach((ingredient) => {
        stmt.run([ingredient.id, ingredient.recipeId, ingredient.name, ingredient.quantity, ingredient.unit], (err) => {
          if (err && !hasError) {
            hasError = true;
            stmt.finalize();
            reject(err);
          } else {
            completed++;
            if (completed === ingredients.length) {
              stmt.finalize();
              resolve(ingredients);
            }
          }
        });
      });
    });
  }

  findByRecipeId(recipeId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM ingredients WHERE recipe_id = ?`;
      
      db.all(sql, [recipeId], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows.map(row => this._mapRow(row)));
        }
      });
    });
  }

  deleteByRecipeId(recipeId) {
    return new Promise((resolve, reject) => {
      const sql = `DELETE FROM ingredients WHERE recipe_id = ?`;
      
      db.run(sql, [recipeId], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.changes);
        }
      });
    });
  }

  _mapRow(row) {
    return {
      id: row.id,
      recipeId: row.recipe_id,
      name: row.name,
      quantity: row.quantity,
      unit: row.unit
    };
  }
}

module.exports = new IngredientRepository();
