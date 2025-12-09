import { APIError as BetterAuthApiError } from 'better-auth'
import type { FastifyInstance } from 'fastify'
import {
	hasZodFastifySchemaValidationErrors,
	isResponseSerializationError,
} from 'fastify-type-provider-zod'
import { HttpException } from './http-exception'

type FastifyErrorHandler = FastifyInstance['errorHandler']

export const errorHandler: FastifyErrorHandler = (error, request, reply) => {
	if (hasZodFastifySchemaValidationErrors(error)) {
		return reply.status(422).send({
			error: 'Validation Error',
			message: "Request doesn't match the schema",
			statusCode: 422,
			details: {
				issues: error.validation,
				method: request.method,
				url: request.url,
			},
		})
	}

	if (isResponseSerializationError(error)) {
		return reply.status(500).send({
			error: 'Internal Server Error',
			message: "Response doesn't match the schema",
			statusCode: 500,
			details: {
				issues: error.cause.issues,
				method: error.method,
				url: error.url,
			},
		})
	}

	if (error instanceof HttpException) {
		return reply.status(error.statusCode).send(error)
	}

	if (error instanceof BetterAuthApiError) {
		return reply.status(error.statusCode).send(error)
	}

	console.error(error)

	return reply.status(500).send({
		statusCode: 500,
		error: 'Internal Server Error',
		message: 'Internal Server Error',
	})
}
