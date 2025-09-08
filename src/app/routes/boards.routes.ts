import type { FastifyInstance } from 'fastify'
import { createBoardController } from '@/modules/boards/controllers/create-board.controller'
import { getBoardWithDetailsByIdController } from '@/modules/boards/controllers/get-board-with-details-by-id.controller'
import { getBoardsByOrganizationIdController } from '@/modules/boards/controllers/get-boards-by-organization-id.controller'

export function boardsRoutes(app: FastifyInstance) {
	app.route({
		method: ['POST'],
		url: '/boards/create',
		handler: createBoardController,
	})

	app.route({
		method: ['GET'],
		url: '/boards/organization/:organizationId',
		handler: getBoardsByOrganizationIdController,
	})

	app.route({
		method: ['GET'],
		url: '/boards/:boardId/details',
		handler: getBoardWithDetailsByIdController,
	})
}
