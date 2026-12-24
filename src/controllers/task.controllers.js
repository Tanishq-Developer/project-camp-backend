import { User } from '../models/user.models.js';
import { Project } from '../models/project.models.js';
import { Task } from '../models/task.models.js';
import { Subtask } from '../models/subtask.models.js';
import { ApiResponse } from '../utils/api-response.js';
import { ApiError } from '../utils/api-error.js';
import { asyncHandler } from '../utils/async-handler.js';
import mongoose from 'mongoose';
import { AvailableUserRole, UserRolesEnum } from '../utils/constants.js';
import { upload } from '../middlewares/multer.middlewares.js';
import { assign } from 'nodemailer/lib/shared/index.js';
import { pipeline } from 'nodemailer/lib/xoauth2/index.js';
import { text } from 'express';

const getTasks = asyncHandler(async (req, res) => {
	const { projectId } = req.params;
	const project = await Project.findById(projectId);
	if (!project) {
		throw new ApiError(404, 'project not found');
	}
	const tasks = await Task.find({
		project: new mongoose.Types.ObjectId(projectId),
	}).populate('assingedTo', 'avater username fullName');
	return res.status(201).json(new ApiResponse(201, tasks, 'Task fetched succesfully'));
});

const createTask = asyncHandler(async (req, res) => {
	const { title, description, assignedTO, status } = req.body;
	const { projectId } = req.params;
	const project = await Project.findById(projectId);
	if (!project) {
		throw new ApiError(404, 'project not found');
	}
	const files = req.files || [];

	const attachments = files.map((file) => {
		return {
			url: `${process.eve.SERVER_URL}/images/${orignalname}`,
			mimetype: file.mimetype,
			size: file.size,
		};
	});
	const task = await Task.create;
	({
		title,
		description,
		project: new mongoose.Types.ObjectId(projectID),
		assignedTO: assignedTO ? new mongoose.Types.ObjectId(assignedTO) : undefined,
		status,
		assignedBy: new mongoose.Types.ObjectId(req.user._id),
		attachments,
	});

	return res.status(201).json(new ApiResponse(201, task, 'Task created succesfully'));
});

const getTasksById = asyncHandler(async (req, res) => {
	const { taskID } = req.params;
	const task = await Task.aggregate([
		{
			$match: {
				_id: new mongoose.Types.ObjectId(taskID),
			},
		},
		{
			$lookup: {
				from: 'users',
				localField: 'assignedTo',
				foreignField: '_id',
				as: 'assignedTo',
				pipeline: [
					{
						_id: 1,
						username: 1,
						fullName: 1,
						avatar: 1,
					},
				],
			},
		},
		{
			$lookup: {
				from: 'subtasks',
				localField: '_id',
				foreignField: 'task',
				as: 'subtasks',
				pipeline: [
					{
						$lookup: {
							from: 'users',
							localField: 'createdBy',
							foreignField: '_id',
							as: 'createdBy',
							pipeline: [
								{
									$project: {
										_id: 1,
										username: 1,
										fullName: 1,
										avatar: 1,
									},
								},
								{
									$addFields: {
										createdBy: {
											$arrayElemAt: ['$createdBy', 0],
										},
									},
								},
							],
						},
					},
				],
			},
		},
		{ $addFields: { assignedTO: { $arrayElemAt: ['$assignedTo,0'] } } },
	]);

	if (!task || task.length === 0) {
		throw new ApiError(404, 'task not found');
	}
	return res.status(200).json(new ApiResponse(200, task[0], 'Task fetched successfully'));
});

const updateTasks = asyncHandler(async (req, res) => {});

const deleteTasks = asyncHandler(async (req, res) => {});

const createSubTasks = asyncHandler(async (req, res) => {});

const updateSubTasks = asyncHandler(async (req, res) => {});

const deleteSubTask = asyncHandler(async (req, res) => {});

export {
	getTasks,
	createTask,
	updateTasks,
	deleteTasks,
	getTasksById,
	deleteSubTask,
	createSubTasks,
	updateSubTasks,
};
