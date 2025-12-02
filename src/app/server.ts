import fastifyCors from '@fastify/cors'
import fastify from 'fastify'
import {
	serializerCompiler,
	validatorCompiler,
} from 'fastify-type-provider-zod'
import { env } from '@/infra/env'
import { errorHandler } from '@/shared/errors/error-handler'
import { appRoutes } from './routes'

export const app = fastify()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler(errorHandler)

app.register(fastifyCors, {
	origin: [
		'http://localhost:3000',
		'http://localhost:5173',
		'http://localhost:4173',
	],
	methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
	credentials: true,
	maxAge: 86400,
})

app.register(appRoutes)

app.ready(() => {
	console.log(app.printRoutes({ commonPrefix: false }))
})

app
	.listen({
		host: '0.0.0.0',
		port: env.PORT,
	})
	.then(() => {
		console.log('HTTP Server Running!')
	})
