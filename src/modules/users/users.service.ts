import { pool } from '../../db';
import type { IUpdateUserPayload, IUser } from './users.interface';
import bcrypt from 'bcryptjs';
import { userRepository } from './users.repository';
import AppError from '../../utils/AppError';
import type { IUpdateUser } from './users.validation';

// ----- Create user -----
const createUserIntoDB = async (payload: IUser) => {
    const existingUser = await userRepository.findUserByEmail(payload.email);
    if (existingUser) {
        throw new AppError(409, 'Email already registered');
    }

    const hashPassword = await bcrypt.hash(payload.password, 10);

    return await userRepository.createUser({ ...payload, password: hashPassword });
};

// ----- Get all users -----
const getAllUsersFromDB = async () => {
    const result = await userRepository.getAllUser();

    return result;
};

// ----- Get single user -----
const getSingleUserFromDB = async (id: string) => {
    const userId = Number(id);
    const result = await userRepository.getSingleUser(userId);

    return result;
};

// ----- Update user -----
const updateUserFromDB = async (payload: IUpdateUser, id: string) => {
    const userId = Number(id);

    // Check existing user
    const existUser = await userRepository.findUserById(userId);
    if (!existUser) {
        throw new AppError(404, 'User not found');
    }

    // Check ownership

    return await userRepository.updateUser(payload, userId);
};

const userDeleteFromDB = async (id: string) => {
    const result = await pool.query(
        `
            DELETE FROM users WHERE id = $1 
        `,
        [id],
    );

    return result;
};

export const usersService = {
    createUserIntoDB,
    getAllUsersFromDB,
    getSingleUserFromDB,
    updateUserFromDB,
    userDeleteFromDB,
};
