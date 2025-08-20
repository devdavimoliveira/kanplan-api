import type { FastifyInstance } from 'fastify'
import { createTaskController } from '@/modules/tasks/controllers/create-task.controller'

export function tasksRoutes(app: FastifyInstance) {
	app.route({
		method: ['POST'],
		url: '/tasks/create',
		handler: createTaskController,
	})
}
