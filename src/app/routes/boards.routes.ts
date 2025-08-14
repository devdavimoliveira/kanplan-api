import type { FastifyInstance } from 'fastify'
import { createBoardController } from '@/modules/boards/controllers/create-board.controller'

export function boardsRoutes(app: FastifyInstance) {
	app.route({
		method: ['POST'],
		url: '/boards/create',
		handler: createBoardController,
	})
}
