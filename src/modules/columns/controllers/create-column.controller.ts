import crypto from 'node:crypto'
import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeCreateColumnUseCase } from '../factories/make-create-column-use-case'
import type { createColumnSchema } from '../schemas/create-column.schema'

export async function createColumnController(
	request: FastifyRequest<{
		Body: z.infer<typeof createColumnSchema.body>
	}>,
	reply: FastifyReply
) {
	const { title, position, boardId } = request.body
	const user = request.session!.user

	const id = crypto.randomUUID()

	const createColumnUseCase = makeCreateColumnUseCase()

	const result = await createColumnUseCase.execute(
		{
			id,
			title,
			position,
			boardId,
		},
		user
	)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(201).send(value)
	)
}
