import { Router } from 'express';
// import {login} from "../controllers/auth.controller.js";
import {
	addMembersToProject,
	createProject,
	deleteMember,
	getProjects,
	getProjectById,
	getProjectMembers,
	updateProject,
	deleteProject,
	updateMemberRole,
} from '../controllers/project.controller.js';

import { validate } from '../middlewares/validator.middleware.js';
import { createProjectvalidator, addMembertoProjectValidator } from '../validators/index.js';
import { userRegisterValidator } from '../validators/index.js';
import { verifyJWT, validateProjectPermission } from '../middlewares/auth.middleware.js';
import { verify } from 'crypto';
import router from './auth.route.js';
import { AvailableUserRole, UserRolesEnum } from '../utils/constant.js';

const router = Router();
router.use(verifyJWT);

router
	.route('/:projectId')
	.get(validateProjectPermission(AvailableUserRole), getProjectById)
	.put(
		validateProjectPermission,
		createProjectvalidator([UserRolesEnum.ADMIN]),
		validate,
		updateProject,
	)
	.delete(validateProjectPermission([UserRolesEnum.ADMIN]), deleteProject);

router
	.route('/projectId/members')
	.get(getProjectMembers)
	.post(
		validateProjectPermission([UserRolesEnum.ADMIN]),
		addMembertoProjectValidator,
		addMembersToProject,
	);

router
	.route('/projectId/members/:userId')
	.put(validateProjectPermission([UserRolesEnum.ADMIN]), updateMemberRole)
	.delete(validateProjectPermission([UserRolesEnum.ADMIN]), deleteMember);

export default router;
