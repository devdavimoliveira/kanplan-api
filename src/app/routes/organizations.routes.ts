import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { getBoardsByOrganizationIdController } from '@/modules/organizations/controllers/get-boards-by-organization-id.controller'
import { getBoardsByOrganizationIdSchema } from '@/modules/organizations/schemas/get-boards-by-organization-id.schema'

export function organizationsRoutes(app: FastifyInstance) {
	app.withTypeProvider<ZodTypeProvider>().route({
		method: ['GET'],
		url: '/organizations/:organizationId/boards',
		schema: getBoardsByOrganizationIdSchema,
		handler: getBoardsByOrganizationIdController,
	})
}
