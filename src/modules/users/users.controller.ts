import type { NextFunction, Request, Response } from 'express';
import sendResponse from '../../utils/sendResponse';
import { usersService } from './users.service';
import AppError from '../../utils/AppError';

// User Create
const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await usersService.createUserIntoDB(req.body);

        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: 'User created successfully',
            data: result,
        });
    } catch (error: any) {
        next(error);
    }
};

// Get all user
const getAllUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await usersService.getAllUsersFromDB();

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User retrived successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

// Get single user
const getSingleUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await usersService.getSingleUserFromDB(Number(req.params.id), req.user!);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User retrived successfully',
            data: result,
        });
    } catch (error: any) {
        next(error);
    }
};

// Update user
const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await usersService.updateUserFromDB(Number(req.params.id), req.body, req.user!);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User updated successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

// Delete User
const userDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await usersService.userDeleteFromDB(Number(req.params.id), req.user!);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};

export const usersController = {
    createUser,
    getAllUser,
    getSingleUser,
    updateUser,
    userDelete,
};
