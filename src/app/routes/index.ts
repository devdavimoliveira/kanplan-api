import type { FastifyInstance } from 'fastify'
import { authRoutes } from './auth.routes'
import { boardsRoutes } from './boards.routes'
import { columnsRoutes } from './columns.route'
import { organizationsRoutes } from './organizations.routes'
import { tasksRoutes } from './tasks.routes'

export function appRoutes(app: FastifyInstance) {
	app.register(boardsRoutes)
	app.register(columnsRoutes)
	app.register(tasksRoutes)
	app.register(organizationsRoutes)
	app.register(authRoutes)
}
