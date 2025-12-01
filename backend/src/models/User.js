// const database = require('../config/database');
const database = require('../config/mockDatabase');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');

class User {
    static async create(userData) {
        const pool = database.getPool();
        const connection = await pool.getConnection();
        const id = uuidv4();
        const passwordHash = await bcrypt.hash(userData.password, 10);

        try {
            const sql = `
        INSERT INTO users (id, academy_id, username, password_hash, full_name, role, phone, email)
        VALUES (:id, :academy_id, :username, :password_hash, :full_name, :role, :phone, :email)
      `;

            await connection.execute(sql, {
                id: id,
                academy_id: userData.academy_id || null,
                username: userData.username,
                password_hash: passwordHash,
                full_name: userData.full_name,
                role: userData.role,
                phone: userData.phone || null,
                email: userData.email || null
            });

            await connection.commit();
            const { password, ...userWithoutPassword } = userData;
            return { id, ...userWithoutPassword };
        } catch (err) {
            await connection.rollback();
            throw err;
        } finally {
            if (connection) await connection.close();
        }
    }

    static async findByUsername(username, academyId) {
        const pool = database.getPool();
        const connection = await pool.getConnection();
        try {
            // Check both username and email
            let sql = `SELECT * FROM users WHERE (username = :username OR email = :username)`;
            const binds = { username };

            if (academyId) {
                sql += ` AND academy_id = :academyId`;
                binds.academyId = academyId;
            }

            const result = await connection.execute(sql, binds);
            // Map password_hash to password for compatibility with auth logic
            const user = result.rows[0];
            if (user) {
                user.password = user.password_hash; // Map for auth check
            }
            return user;
        } finally {
            if (connection) await connection.close();
        }
    }

    static async findByUsernameGlobal(username) {
        return this.findByUsername(username, null);
    }

    static async findById(id) {
        const pool = database.getPool();
        const connection = await pool.getConnection();
        try {
            const result = await connection.execute(
                `SELECT * FROM users WHERE id = :id`,
                [id]
            );
            return result.rows[0];
        } finally {
            if (connection) await connection.close();
        }
    }

    static async findByAcademy(academyId, role) {
        const pool = database.getPool();
        const connection = await pool.getConnection();
        try {
            let sql = `SELECT id, academy_id, username, full_name, role, phone, email, created_at, last_login FROM users WHERE academy_id = :academyId`;
            const binds = { academyId };

            if (role) {
                sql += ` AND role = :role`;
                binds.role = role;
            }

            sql += ` ORDER BY full_name ASC`;

            const result = await connection.execute(sql, binds);
            return result.rows;
        } finally {
            if (connection) await connection.close();
        }
    }

    static async update(id, data) {
        const pool = database.getPool();
        const connection = await pool.getConnection();
        try {
            let sql = 'UPDATE users SET updated_at = CURRENT_TIMESTAMP';
            const binds = { id };

            if (data.full_name) { sql += ', full_name = :full_name'; binds.full_name = data.full_name; }
            if (data.phone !== undefined) { sql += ', phone = :phone'; binds.phone = data.phone; }
            if (data.email !== undefined) { sql += ', email = :email'; binds.email = data.email; }
            if (data.password) {
                const passwordHash = await bcrypt.hash(data.password, 10);
                sql += ', password_hash = :password_hash';
                binds.password_hash = passwordHash;
            }

            sql += ' WHERE id = :id';

            await connection.execute(sql, binds);
            await connection.commit();
            return this.findById(id);
        } catch (err) {
            await connection.rollback();
            throw err;
        } finally {
            if (connection) await connection.close();
        }
    }

    static async delete(id) {
        const pool = database.getPool();
        const connection = await pool.getConnection();
        try {
            await connection.execute(`DELETE FROM users WHERE id = :id`, [id]);
            await connection.commit();
            return true;
        } catch (err) {
            await connection.rollback();
            throw err;
        } finally {
            if (connection) await connection.close();
        }
    }
}

module.exports = User;
