const db = require('../config/database');

class RecipeRepository {
  create(recipe) {
    return new Promise((resolve, reject) => {
      const { id, name, instructions, dietTags } = recipe;
      const dietTagsJson = JSON.stringify(dietTags || []);
      
      const sql = `INSERT INTO recipes (id, name, instructions, diet_tags) VALUES (?, ?, ?, ?)`;
      
      db.run(sql, [id, name, instructions, dietTagsJson], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id, name, instructions, dietTags });
        }
      });
    });
  }

  findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM recipes WHERE id = ?`;
      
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

  findAll(filters = {}) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT DISTINCT r.* FROM recipes r`;
      const params = [];
      const conditions = [];

      // Filter by ingredient
      if (filters.ingredient) {
        sql += ` INNER JOIN ingredients i ON r.id = i.recipe_id`;
        conditions.push(`LOWER(i.name) LIKE LOWER(?)`);
        params.push(`%${filters.ingredient}%`);
      }

      // Filter by search (recipe name)
      if (filters.search) {
        conditions.push(`LOWER(r.name) LIKE LOWER(?)`);
        params.push(`%${filters.search}%`);
      }

      // Filter by diet tag
      if (filters.dietTag) {
        conditions.push(`LOWER(r.diet_tags) LIKE LOWER(?)`);
        params.push(`%${filters.dietTag}%`);
      }

      if (conditions.length > 0) {
        sql += ` WHERE ${conditions.join(' AND ')}`;
      }

      sql += ` ORDER BY r.created_at DESC`;

      db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows.map(row => this._mapRow(row)));
        }
      });
    });
  }

  update(id, recipe) {
    return new Promise((resolve, reject) => {
      const { name, instructions, dietTags } = recipe;
      const dietTagsJson = JSON.stringify(dietTags || []);
      
      const sql = `UPDATE recipes SET name = ?, instructions = ?, diet_tags = ? WHERE id = ?`;
      
      db.run(sql, [name, instructions, dietTagsJson, id], function(err) {
        if (err) {
          reject(err);
        } else if (this.changes === 0) {
          resolve(null);
        } else {
          resolve({ id, name, instructions, dietTags });
        }
      });
    });
  }

  delete(id) {
    return new Promise((resolve, reject) => {
      const sql = `DELETE FROM recipes WHERE id = ?`;
      
      db.run(sql, [id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.changes > 0);
        }
      });
    });
  }

  _mapRow(row) {
    return {
      id: row.id,
      name: row.name,
      instructions: row.instructions,
      dietTags: JSON.parse(row.diet_tags || '[]'),
      createdAt: row.created_at
    };
  }
}

module.exports = new RecipeRepository();
