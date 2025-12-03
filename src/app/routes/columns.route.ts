import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { createColumnController } from '@/modules/columns/controllers/create-column.controller'
import { getColumnsByBoardIdController } from '@/modules/columns/controllers/get-columns-by-board-id.controller'
import { createColumnSchema } from '@/modules/columns/schemas/create-column.schema'
import { getColumnsByBoardIdSchema } from '@/modules/columns/schemas/get-columns-by-board-id.schema'

export function columnsRoutes(app: FastifyInstance) {
	app.withTypeProvider<ZodTypeProvider>().route({
		method: ['POST'],
		url: '/columns/create',
		schema: createColumnSchema,
		handler: createColumnController,
	})

	app.withTypeProvider<ZodTypeProvider>().route({
		method: ['GET'],
		url: '/columns/board/:boardId',
		schema: getColumnsByBoardIdSchema,
		handler: getColumnsByBoardIdController,
	})
}
