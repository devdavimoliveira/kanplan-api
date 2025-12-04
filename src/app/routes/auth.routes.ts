import type { FastifyInstance } from 'fastify'
import { authenticate } from '@/modules/auth/controllers/authenticate'

export async function authRoutes(app: FastifyInstance) {
	app.route({
		method: ['GET', 'POST'],
		url: '/auth/*',
		schema: {
			tags: ['auth'],
		},
		handler: authenticate,
	})
}
