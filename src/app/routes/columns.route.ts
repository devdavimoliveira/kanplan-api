import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { createColumnController } from '@/modules/columns/controllers/create-column.controller'
import { createColumnSchema } from '@/modules/columns/schemas/create-column.schema'
import { auth } from '../hooks/auth.middleware'

export function columnsRoutes(app: FastifyInstance) {
	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['POST'],
			url: '/columns/create',
			schema: createColumnSchema,
			handler: createColumnController,
		})
}
