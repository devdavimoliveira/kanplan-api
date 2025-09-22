import type { FastifyInstance } from 'fastify'
import { createTaskController } from '@/modules/tasks/controllers/create-task.controller'
import { moveTaskController } from '@/modules/tasks/controllers/move-task.controller'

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
}
