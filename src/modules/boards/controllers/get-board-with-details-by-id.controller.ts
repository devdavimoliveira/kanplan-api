import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeGetBoardWithDetailsByIdUseCase } from '../factories/make-get-board-with-details-by-id-use-case'
import type { getBoardWithDetailsByIdSchema } from '../schemas/get-board-with-details-by-id.schema'

export async function getBoardWithDetailsByIdController(
	request: FastifyRequest<{
		Params: z.infer<typeof getBoardWithDetailsByIdSchema.params>
	}>,
	reply: FastifyReply
) {
	const { boardId } = request.params
	const user = request.session!.user

	const result = await makeGetBoardWithDetailsByIdUseCase().execute(
		boardId,
		user
	)

	handleEither(
		result,
		error => {
			throw error
		},
		value => reply.status(200).send(value)
	)
}
