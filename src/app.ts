import fastifyCors from '@fastify/cors'
import fastify from 'fastify'
import { appRoutes } from './http/routes'

export const app = fastify()

app.register(fastifyCors, {
	origin: 'http://localhost:3000',
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
	credentials: true,
	maxAge: 86400,
})

app.register(appRoutes)

app.ready(() => {
	console.log(app.printRoutes({ commonPrefix: false }))
})
