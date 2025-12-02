import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { createBoardController } from '@/modules/boards/controllers/create-board.controller'
import { getBoardWithDetailsByIdController } from '@/modules/boards/controllers/get-board-with-details-by-id.controller'
import { getBoardsByOrganizationIdController } from '@/modules/boards/controllers/get-boards-by-organization-id.controller'
import { createBoardSchema } from '@/modules/boards/schemas/create-board.schema'
import { getBoardWithDetailsByIdSchema } from '@/modules/boards/schemas/get-board-with-details-by-id.schema'
import { getBoardsByOrganizationIdSchema } from '@/modules/boards/schemas/get-boards-by-organization-id.schema'

export function boardsRoutes(app: FastifyInstance) {
	app.withTypeProvider<ZodTypeProvider>().route({
		method: ['POST'],
		url: '/boards/create',
		schema: createBoardSchema,
		handler: createBoardController,
	})

	app.withTypeProvider<ZodTypeProvider>().route({
		method: ['GET'],
		url: '/boards/organization/:organizationId',
		schema: getBoardsByOrganizationIdSchema,
		handler: getBoardsByOrganizationIdController,
	})

	app.withTypeProvider<ZodTypeProvider>().route({
		method: ['GET'],
		url: '/boards/:boardId/details',
		schema: getBoardWithDetailsByIdSchema,
		handler: getBoardWithDetailsByIdController,
	})
}
