import fastifyCors from '@fastify/cors'
import fastify from 'fastify'
import { usersRoutes } from './http/controllers/users/routes'

export const app = fastify()

app.register(fastifyCors, {
	origin: [
		'http://localhost:3000',
		'http://localhost:5173',
		'http://localhost:4173',
	],
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
	credentials: true,
	maxAge: 86400,
})

app.register(usersRoutes)

app.ready(() => {
	console.log(app.printRoutes({ commonPrefix: false }))
})
