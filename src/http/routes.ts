import type { FastifyInstance } from 'fastify'
import { authenticate } from './controllers/authenticate'

export async function appRoutes(app: FastifyInstance) {
	app.route({
		method: ['GET', 'POST'],
		url: '/auth/*',
		handler: authenticate,
	})
}
