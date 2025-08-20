import type { FastifyInstance } from 'fastify'
import { createColumnController } from '@/modules/columns/controllers/create-column.controller'

export function columnsRoutes(app: FastifyInstance) {
	app.route({
		method: ['POST'],
		url: '/columns/create',
		handler: createColumnController,
	})
}
