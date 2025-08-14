import type { FastifyInstance } from 'fastify'
import { authenticate } from '@/modules/users/controllers/authenticate'

export async function usersRoutes(app: FastifyInstance) {
	app.route({
		method: ['GET', 'POST'],
		url: '/auth/*',
		handler: authenticate,
	})
}
