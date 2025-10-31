import type { FastifyInstance } from 'fastify'
import { createTaskController } from '@/modules/tasks/controllers/create-task.controller'
import { moveTaskController } from '@/modules/tasks/controllers/move-task.controller'
import { removeTaskController } from '@/modules/tasks/controllers/remove-task.controller'

export function tasksRoutes(app: FastifyInstance) {
	app.route({
		method: ['POST'],
		url: '/tasks/create',
		handler: createTaskController,
	})

	app.route({
		method: ['PATCH'],
		url: '/tasks/move',
		handler: moveTaskController,
	})

	app.route({
		method: ['DELETE'],
		url: '/tasks/:taskId',
		handler: removeTaskController,
	})
}
