import { pool } from '../../db';
import type { IUpdateUserPayload, IUser } from './users.interface';
import bcrypt from 'bcryptjs';
import { userRepository } from './users.repository';
import AppError from '../../utils/AppError';
import type { IUpdateUser } from './users.validation';
import type { Role } from '../../types';
import { checkOwnerOrAdmin } from '../../utils/checkOwnerOrAdmin';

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
const getSingleUserFromDB = async (id: number, currentUser: { id: number; role: Role }) => {
    // Check owner of admin
    checkOwnerOrAdmin(currentUser, id);

    const result = await userRepository.getSingleUser(id);
    if (!result) {
        throw new AppError(401, 'User not found');
    }

    return result;
};

// ----- Update user -----
const updateUserFromDB = async (userId: number, payload: IUpdateUser, currentUser: { id: number; role: Role }) => {
    // 1. Check owner or admin
    checkOwnerOrAdmin(currentUser, userId);

    // 2. A regular user cannot change their own role/status
    if (currentUser.role !== 'admin' && (payload.role !== undefined || payload.status !== undefined)) {
        throw new AppError(403, 'Only admin can change role or status');
    }

    // 3. Check existing user
    const existUser = await userRepository.findUserById(userId);
    if (!existUser) {
        throw new AppError(404, 'User not found');
    }

    // 4. Check email duplicate
    if (payload.email && payload.email !== existUser.email) {
        const emailTaken = await userRepository.findUserByEmail(payload.email);
        if (emailTaken) throw new AppError(409, 'Email already registered');
    }

    return await userRepository.updateUser(userId, payload);
};

// ----- Delete User -----
const userDeleteFromDB = async (userId: number, currentUser: { id: number; role: Role }) => {
    // 1. Check owner or admin
    checkOwnerOrAdmin(currentUser, userId);

    // 2. Check exist user
    const existUser = await userRepository.findUserById(userId);
    if (!existUser) {
        throw new AppError(404, 'User not found');
    }

    return await userRepository.deleteUser(userId);
};

export const usersService = {
    createUserIntoDB,
    getAllUsersFromDB,
    getSingleUserFromDB,
    updateUserFromDB,
    userDeleteFromDB,
};
