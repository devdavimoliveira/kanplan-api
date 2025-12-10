import crypto from 'node:crypto'
import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeCreateBoardUseCase } from '../factories/make-create-board-use-case'
import type { createBoardSchema } from '../schemas/create-board.schema'

export async function createBoardController(
	request: FastifyRequest<{
		Body: z.infer<typeof createBoardSchema.body>
	}>,
	reply: FastifyReply
) {
	const { name, highlightColor, organizationId, memberId } = request.body
	const user = request.session!.user

	const createBoardUseCase = makeCreateBoardUseCase()

	const id = crypto.randomUUID()

	const result = await createBoardUseCase.execute(
		{
			id,
			name,
			highlightColor,
			organizationId,
			memberId,
		},
		user
	)

	handleEither(
		result,
		error => {
			throw error
		},
		value => reply.status(201).send(value)
	)
}
