const pool = require('../config/database');

class Task {
  static async create({ userId, title, description }) {
    const result = await pool.query(
      'INSERT INTO tasks (user_id, title, description) VALUES ($1, $2, $3) RETURNING *',
      [userId, title, description]
    );
    return result.rows[0];
  }

  static async findById(id) {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  static async update(id, { title, description }) {
    let query = 'UPDATE tasks SET';
    const values = [];
    let paramCount = 1;

    if (title !== undefined) {
      query += ` title = $${paramCount},`;
      values.push(title);
      paramCount++;
    }

    if (description !== undefined) {
      query += ` description = $${paramCount},`;
      values.push(description);
      paramCount++;
    }

    query = query.slice(0, -1);
    query += ` WHERE id = $${paramCount} RETURNING *`;
    values.push(id);

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async toggleComplete(id) {
    const result = await pool.query(
      'UPDATE tasks SET is_completed = NOT is_completed WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async getAll() {
    const result = await pool.query(`
      SELECT t.*, u.name as user_name, u.email as user_email 
      FROM tasks t 
      JOIN users u ON t.user_id = u.id 
      ORDER BY t.created_at DESC
    `);
    return result.rows;
  }

  static async getCount() {
    const result = await pool.query('SELECT COUNT(*) FROM tasks');
    return parseInt(result.rows[0].count);
  }
}

module.exports = Task;
