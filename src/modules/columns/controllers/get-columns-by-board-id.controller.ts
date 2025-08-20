import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeGetColumnsByBoardIdUseCase } from '../factories/make-get-columns-by-board-id-use-case'

export async function getColumnsByBoardIdController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const routeParamsSchema = z.object({
		boardId: z.string().nonempty('Parâmetro `boardId` é obrigatório'),
	})

	const validation = validateWithSchema(routeParamsSchema, request.params)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { boardId } = validation.value

	const getBoardByIdUseCase = makeGetColumnsByBoardIdUseCase()

	const result = await getBoardByIdUseCase.execute(boardId)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(200).send(value)
	)
}
