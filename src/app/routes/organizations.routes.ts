import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { getBoardsByOrganizationIdController } from '@/modules/organizations/controllers/get-boards-by-organization-id.controller'
import { getBoardsByOrganizationIdSchema } from '@/modules/organizations/schemas/get-boards-by-organization-id.schema'
import { auth } from '../hooks/auth.middleware'

export function organizationsRoutes(app: FastifyInstance) {
	app
		.withTypeProvider<ZodTypeProvider>()
		.register(auth)
		.route({
			method: ['GET'],
			url: '/organizations/:organizationId/boards',
			schema: getBoardsByOrganizationIdSchema,
			handler: getBoardsByOrganizationIdController,
		})
}
