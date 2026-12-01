import { pool } from '../../db';
import type { IUser } from './users.interface';

const findUserByEmail = async (email: string) => {
    const result = await pool.query(
        `
            SELECT * FROM users WHERE email = $1
        `,
        [email],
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

export const userRepository = {
    createUser,
    findUserByEmail,
    getAllUser,
    getSingleUser,
};
