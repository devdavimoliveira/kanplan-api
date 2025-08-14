import type { FastifyInstance } from 'fastify'
import { usersRoutes } from './users.routes'

export function appRoutes(app: FastifyInstance) {
	app.register(usersRoutes)
}
