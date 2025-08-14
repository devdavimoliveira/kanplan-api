import type { FastifyInstance } from 'fastify'
import { boardsRoutes } from './boards.routes'
import { usersRoutes } from './users.routes'

export function appRoutes(app: FastifyInstance) {
	app.register(usersRoutes)
	app.register(boardsRoutes)
}
