import { body } from 'express-validator';
import { AvailableUserRole } from '../utils/constant.js';
const userRegisterValidator = () => {
	return [
		body('email')
			.trim()
			.notEmpty()
			.withMessage('Email is required')
			.isEmail()
			.withMessage('Please provide a valid email'),
		body('username')
			.trim()
			.notEmpty()
			.withMessage('Username is required')
			.isLowercase()
			.isLowercase('Username must be lower')
			.isLength({ min: 3 })
			.withMessage('Username must be at least 3 characters long '),
		body('password').trim().notEmpty().withMessage('Password is required'),
		body('fullName').optional().trim(),
	];
};

const userLoginValidator = () => {
	return [
		body('email').optional().isEmail().withMessage('Please provide a valid email'),
		body('password').notEmpty().withMessage('Password is required'),
	];
};

const userChangeCurrentPasswordValidator = () => {
	return [
		body('oldPassword').notEmpty().withMessage('old password is required'),
		body('newPassword').notEmpty().withMessage('New password is required'),
	];
};

const userForgotPasswordValidator = () => {
	return [
		body('email')
			.notEmpty()
			.withMessage('Email is required')
			.isEmail()
			.withMessage('Email is invalid'),
	];
};

const userResetForgotPasswordValidator = () => {
	return [
		body('newPassword')
			.notEmpty()
			.withMessage('Email is required')
			.isEmail()
			.withMessage('Email is invalid'),
		body('description').optional(),
	];
};
const createProjectvalidator = () => {
	return [body('name').notEmpty().withMessage('Name is required')];
};

const addMembertoProjectValidator = () => {
	return [
		body('email')
			.trim()
			.notEmpty()
			.withMessage('email is required')
			.isEmail()
			.withMessage('email is invalid'),
		body('role')
        .notEmpty()
        .withMessage('Role is required')
        .isIn(AvailableUserRole)
        .withMessage("Role is invalid")
    ];
};

export {
	userLoginValidator,
	userRegisterValidator,
    createProjectvalidator,
    addMembertoProjectValidator,
	userForgotPasswordValidator,
	userResetForgotPasswordValidator,
	userChangeCurrentPasswordValidator,
};
