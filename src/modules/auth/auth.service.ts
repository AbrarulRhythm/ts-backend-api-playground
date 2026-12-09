import bcrypt from 'bcryptjs';
import { pool } from '../../db';
import type { IAuth } from './auth.interface';
import jwt, { type SignOptions } from 'jsonwebtoken';
import config from '../../config';
import { userRepository } from '../users/users.repository';
import AppError from '../../utils/AppError';
import type { StringValue } from 'ms';

const loginUserIntoDB = async (payload: IAuth) => {
    const { email, password } = payload;

    // Check user exist
    const user = await userRepository.findUserByEmail(email);
    if (!user) {
        throw new AppError(401, 'Invalid email or password');
    }

    // Match password
    const matchPassword = await bcrypt.compare(password, user.password);

    if (!matchPassword) {
        throw new AppError(401, 'Invalid email or password');
    }

    // Check status
    if (!user.status) {
        throw new AppError(403, 'Access denied');
    }

    // If pass all then generate JWT token
    const jwtPayload = {
        id: user.id,
        role: user.role,
    };

    const signOptions: SignOptions = {
        expiresIn: config.jwt_expires_in as StringValue,
    };

    const accessToken = jwt.sign(jwtPayload, config.jwt_secret, signOptions);

    const { id, name, email: userEmail, role, status } = user;
    return { token: accessToken, user: { id, name, email: userEmail, role, status } };
};

export const authService = {
    loginUserIntoDB,
};
