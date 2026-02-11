const db = require('../config/database');

class MealPlanRepository {
  create(mealPlan) {
    return new Promise((resolve, reject) => {
      const { id, weekStartDate } = mealPlan;
      const sql = `INSERT INTO meal_plans (id, week_start_date) VALUES (?, ?)`;
      
      db.run(sql, [id, weekStartDate], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id, weekStartDate });
        }
      });
    });
  }

  findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM meal_plans WHERE id = ?`;
      
      db.get(sql, [id], (err, row) => {
        if (err) {
          reject(err);
        } else if (row) {
          resolve(this._mapRow(row));
        } else {
          resolve(null);
        }
      });
    });
  }

  findAll() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM meal_plans ORDER BY week_start_date DESC`;
      
      db.all(sql, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows.map(row => this._mapRow(row)));
        }
      });
    });
  }

  _mapRow(row) {
    return {
      id: row.id,
      weekStartDate: row.week_start_date
    };
  }
}

module.exports = new MealPlanRepository();
