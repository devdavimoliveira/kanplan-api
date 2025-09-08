import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeGetBoardWithDetailsByIdUseCase } from '../factories/make-get-board-with-details-by-id-use-case'

export async function getBoardWithDetailsByIdController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const createBoardParamsSchema = z.object({
		boardId: z.string().nonempty('Id do quadro é obrigatório'),
	})

	const validation = validateWithSchema(createBoardParamsSchema, request.params)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { boardId } = validation.value

	const result = await makeGetBoardWithDetailsByIdUseCase().execute(boardId)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(200).send(value)
	)
}
