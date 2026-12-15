import AppError from './AppError';

export const checkOwnerOrAdmin = (currentUser: { id: number; role: string }, ownerId: number) => {
    if (currentUser.role !== 'admin' && currentUser.id !== ownerId) {
        throw new AppError(403, 'You are not allowed to access this resource');
    }
};
