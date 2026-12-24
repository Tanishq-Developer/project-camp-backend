import { Router } from 'express';
// import {login} from "../controllers/auth.controller.js";
import {
	registerUser,
	login,
	logoutUser,
	verifyEmail,
	refreshAccessToken,
	forgotPasswordRequest,
	resetForgotPassword,
	getCurrentUser,
	changeCurrentPassword,
	resendEmailVerification,
} from '../controllers/auth.controller.js';

import { validate } from '../middlewares/validator.middleware.js';
import {
	userChangeCurrentPasswordValidator,
	userForgotPasswordValidator,
	userLoginValidator,
	userResetForgotPasswordValidator,
} from '../validators/index.js';
import { userRegisterValidator } from '../validators/index.js';

import { verifyJWT } from '../middlewares/auth.middleware.js';
import { verify } from 'crypto';
import { upload } from '../middlewares/multer.middlewares.js';

const router = Router();
//unsecured route
router.route('/register').post(userRegisterValidator(), validate, registerUser);

router.route('/login').post(userLoginValidator(), validate, login);

router.route('/verify-eamil/:verificationToken').get(verifyEmail);
router.route('/refresh-token').post(refreshAccessToken);
router
	.route('/forgot-password ')
	.post(userForgotPasswordValidator(), validate, forgotPasswordRequest);

router
	.route('/reset-password/:resetToken')
	.post(userResetForgotPasswordValidator(), validate, resetForgotPassword);
//Secure route
router.route('/logout').post(verifyJWT, logoutUser);
router.route('/current-user').post(verifyJWT, getCurrentUser);

router
	.route('/change-password')
	.post(verifyJWT, userChangeCurrentPasswordValidator(), validate, changeCurrentPassword);

router.route('/resend-email-verification').post(verifyJWT, resendEmailVerification);

export default router;
