import fastifyCors from '@fastify/cors'
import fastifySwagger from '@fastify/swagger'
import ScalarApiReference from '@scalar/fastify-api-reference'
import fastify from 'fastify'
import {
	jsonSchemaTransform,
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

app.register(fastifySwagger, {
	openapi: {
		openapi: '3.1.1',
		info: {
			title: 'Kanplan API',
			description: 'Kanplan API',
			version: '1.0.0',
		},
	},
	transform: jsonSchemaTransform,
})

app.register(ScalarApiReference, {
	routePrefix: '/docs',
	configuration: {
		theme: 'kepler',
	},
})

app.register(fastifyCors, {
	origin: [
		'http://localhost:3000',
		'http://localhost:5173',
		'http://localhost:4173',
		'https://kanplan-app.vercel.app',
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
	.then(address => {
		console.log(`🔥 HTTP server running on ${address}`)
		console.log(`📚 Docs available at ${address}/docs`)
	})
