import type { NextFunction, Request, Response } from 'express';
import sendResponse from '../../utils/sendResponse';
import { authService } from './auth.service';

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.loginUserIntoDB(req.body);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User login successfully',
            data: result,
        });
    } catch (error: any) {
        next(error);
    }
};

export const authController = {
    loginUser,
};
