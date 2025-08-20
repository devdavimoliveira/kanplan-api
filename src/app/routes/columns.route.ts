import type { FastifyInstance } from 'fastify'
import { createColumnController } from '@/modules/columns/controllers/create-column.controller'
import { getColumnsByBoardIdController } from '@/modules/columns/controllers/get-columns-by-board-id.controller'

export function columnsRoutes(app: FastifyInstance) {
	app.route({
		method: ['POST'],
		url: '/columns/create',
		handler: createColumnController,
	})

	app.route({
		method: ['GET'],
		url: '/columns/board/:boardId',
		handler: getColumnsByBoardIdController,
	})
}
