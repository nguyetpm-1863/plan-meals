const db = require('../config/database');

class MealPlanItemRepository {
  createBatch(items) {
    return new Promise((resolve, reject) => {
      if (!items || items.length === 0) {
        resolve([]);
        return;
      }

      const sql = `INSERT INTO meal_plan_items (id, meal_plan_id, day_of_week, recipe_id) VALUES (?, ?, ?, ?)`;
      const stmt = db.prepare(sql);

      let completed = 0;
      let hasError = false;

      items.forEach((item) => {
        stmt.run([item.id, item.mealPlanId, item.dayOfWeek, item.recipeId], (err) => {
          if (err && !hasError) {
            hasError = true;
            stmt.finalize();
            reject(err);
          } else {
            completed++;
            if (completed === items.length) {
              stmt.finalize();
              resolve(items);
            }
          }
        });
      });
    });
  }

  findByMealPlanId(mealPlanId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM meal_plan_items WHERE meal_plan_id = ? ORDER BY day_of_week`;
      
      db.all(sql, [mealPlanId], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows.map(row => this._mapRow(row)));
        }
      });
    });
  }

  findRecipeIdsByMealPlanId(mealPlanId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT DISTINCT recipe_id FROM meal_plan_items WHERE meal_plan_id = ?`;
      
      db.all(sql, [mealPlanId], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows.map(row => row.recipe_id));
        }
      });
    });
  }

  _mapRow(row) {
    return {
      id: row.id,
      mealPlanId: row.meal_plan_id,
      dayOfWeek: row.day_of_week,
      recipeId: row.recipe_id
    };
  }
}

module.exports = new MealPlanItemRepository();
