import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeGetColumnsByBoardIdUseCase } from '../factories/make-get-columns-by-board-id-use-case'
import type { getColumnsByBoardIdSchema } from '../schemas/get-columns-by-board-id.schema'

export async function getColumnsByBoardIdController(
	request: FastifyRequest<{
		Params: z.infer<typeof getColumnsByBoardIdSchema.params>
	}>,
	reply: FastifyReply
) {
	const { boardId } = request.params
	const user = request.session!.user

	const getBoardByIdUseCase = makeGetColumnsByBoardIdUseCase()

	const result = await getBoardByIdUseCase.execute(boardId, user)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(200).send(value)
	)
}
