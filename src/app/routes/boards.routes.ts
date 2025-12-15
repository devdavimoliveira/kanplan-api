import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { createBoardController } from '@/modules/boards/controllers/create-board.controller'
import { getBoardWithDetailsByIdController } from '@/modules/boards/controllers/get-board-with-details-by-id.controller'
import { getColumnsByBoardIdController } from '@/modules/boards/controllers/get-columns-by-board-id.controller'
import { createBoardSchema } from '@/modules/boards/schemas/create-board.schema'
import { getBoardWithDetailsByIdSchema } from '@/modules/boards/schemas/get-board-with-details-by-id.schema'
import { getColumnsByBoardIdSchema } from '@/modules/boards/schemas/get-columns-by-board-id.schema'
import { auth } from '../hooks/auth.middleware'

export function boardsRoutes(app: FastifyInstance) {
	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['POST'],
			url: '/boards/create',
			schema: createBoardSchema,
			handler: createBoardController,
		})

	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['GET'],
			url: '/boards/:boardId/details',
			schema: getBoardWithDetailsByIdSchema,
			handler: getBoardWithDetailsByIdController,
		})

	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['GET'],
			url: '/boards/:boardId/columns',
			schema: getColumnsByBoardIdSchema,
			handler: getColumnsByBoardIdController,
		})
}
