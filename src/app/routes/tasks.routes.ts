import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { assignTaskController } from '@/modules/tasks/controllers/assign-task.controller'
import { createTaskController } from '@/modules/tasks/controllers/create-task.controller'
import { moveTaskController } from '@/modules/tasks/controllers/move-task.controller'
import { removeTaskController } from '@/modules/tasks/controllers/remove-task.controller'
import { updateTaskController } from '@/modules/tasks/controllers/update-task.controller'
import { assignTaskSchema } from '@/modules/tasks/schemas/assign-task.schema'
import { createTaskSchema } from '@/modules/tasks/schemas/create-task.schema'
import { moveTaskSchema } from '@/modules/tasks/schemas/move-task.schema'
import { removeTaskSchema } from '@/modules/tasks/schemas/remove-task.schema'
import { updateTaskSchema } from '@/modules/tasks/schemas/update-task.schema'
import { auth } from '../hooks/auth.middleware'

export function tasksRoutes(app: FastifyInstance) {
	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['POST'],
			url: '/tasks/create',
			schema: createTaskSchema,
			handler: createTaskController,
		})

	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['PATCH'],
			url: '/tasks/move',
			schema: moveTaskSchema,
			handler: moveTaskController,
		})

	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['DELETE'],
			url: '/tasks/:taskId',
			schema: removeTaskSchema,
			handler: removeTaskController,
		})

	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['PATCH'],
			url: '/tasks/:taskId',
			schema: updateTaskSchema,
			handler: updateTaskController,
		})

	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['PATCH'],
			url: '/tasks/:taskId/assign',
			schema: assignTaskSchema,
			handler: assignTaskController,
		})
}
