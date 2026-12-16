import { pool } from '../../db';
import type { IUser } from './users.interface';
import type { IUpdateUser } from './users.validation';

// ----- * Find user by email -----
const findUserByEmail = async (email: string) => {
    const result = await pool.query(
        `
            SELECT * FROM users WHERE email = $1
        `,
        [email],
    );

    return result.rows[0] ?? null;
};

// ----- * Find user by id * -----
const findUserById = async (userId: number) => {
    const result = await pool.query(
        `
            SELECT id, name, email, role, status FROM users WHERE id = $1;
        `,
        [userId],
    );

    return result.rows[0] ?? null;
};

// ----- * Create user * -----
const createUser = async (data: IUser) => {
    const { name, email, password, role, status } = data;

    const result = await pool.query(
        `
            INSERT INTO users (name, email, password, role, status) VALUES
            ($1, $2, $3, COALESCE($4, 'user'), COALESCE($5, true)) RETURNING name, email, role, status
        `,
        [name, email, password, role, status],
    );

    return result.rows[0];
};

// ----- * Get all users * -----
const getAllUser = async () => {
    const result = await pool.query(`
        SELECT id, name, email, role, status, created_at, updated_at
        FROM users;
    `);

    return result.rows;
};

// ----- * Get single user * -----
const getSingleUser = async (userId: number) => {
    const result = await pool.query(
        `
            SELECT name, email, role, status, created_at, updated_at
            FROM users WHERE id = $1;
        `,
        [userId],
    );

    return result.rows[0] ?? null;
};

// ----- * Update User * -----
const ALLOWED_FIELDS = ['name', 'email', 'role', 'status'] as const;

const updateUser = async (userId: number, data: IUpdateUser) => {
    const fields = Object.keys(data).filter((f) => (ALLOWED_FIELDS as readonly string[]).includes(f));
    if (fields.length === 0) return null;

    const setClause = fields.map((field, index) => `${field} = $${index + 1}`);
    setClause.push(`updated_at = NOW()`);

    const values = Object.values(data);

    const result = await pool.query(
        `
            UPDATE users
            SET ${setClause.join(', ')}
            WHERE id = $${fields.length + 1}
            RETURNING id, name, email, role, status, created_at, updated_at;
        `,
        [...values, userId],
    );

    return result.rows[0];
};

// ----- * Delete User * -----
const deleteUser = async (userId: number) => {
    await pool.query(
        `
            DELETE FROM users WHERE id = $1 
        `,
        [userId],
    );
};

export const userRepository = {
    createUser,
    findUserByEmail,
    findUserById,
    getAllUser,
    getSingleUser,
    updateUser,
    deleteUser,
};
