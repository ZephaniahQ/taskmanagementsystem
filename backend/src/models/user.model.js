const pool = require('../config/database');
const bcrypt = require('bcrypt');

class User {
  static async create({ name, email, password, role = 'user' }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at',
      [name, email, hashedPassword, role]
    );
    return result.rows[0];
  }

  static async findByEmail(email) {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  }

  static async findById(id) {
    const result = await pool.query(
      'SELECT id, name, email, role, is_blocked, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async update(id, { name, email, password }) {
    let query = 'UPDATE users SET';
    const values = [];
    let paramCount = 1;

    if (name) {
      query += ` name = $${paramCount},`;
      values.push(name);
      paramCount++;
    }

    if (email) {
      query += ` email = $${paramCount},`;
      values.push(email);
      paramCount++;
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      query += ` password = $${paramCount},`;
      values.push(hashedPassword);
      paramCount++;
    }

    // Remove trailing comma
    query = query.slice(0, -1);
    query += ` WHERE id = $${paramCount} RETURNING id, name, email, role, created_at`;
    values.push(id);

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async getAll() {
    const result = await pool.query(
      'SELECT id, name, email, role, is_blocked, created_at FROM users ORDER BY created_at DESC'
    );
    return result.rows;
  }

  static async toggleBlock(id) {
    const result = await pool.query(
      'UPDATE users SET is_blocked = NOT is_blocked WHERE id = $1 RETURNING id, name, email, is_blocked',
      [id]
    );
    return result.rows[0];
  }

  static async getCount() {
    const result = await pool.query('SELECT COUNT(*) FROM users');
    return parseInt(result.rows[0].count);
  }
}

module.exports = User;
