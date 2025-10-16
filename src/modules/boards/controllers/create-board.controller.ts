import crypto from 'node:crypto'
import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeCreateBoardUseCase } from '../factories/make-create-board-use-case'

export async function createBoardController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const createBoardBodySchema = z.object({
		name: z.string().nonempty('Nome do quadro é obrigatório'),
		highlightColor: z.string().nonempty('Cor de destaque é obrigatório'),
		organizationId: z.string().nonempty('Id da organização é obrigatório'),
		memberId: z.string().nonempty('Id do membro é obrigatório'),
	})

	const validation = validateWithSchema(createBoardBodySchema, request.body)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { name, highlightColor, organizationId, memberId } = validation.value

	const createBoardUseCase = makeCreateBoardUseCase()

	const id = crypto.randomUUID()

	const result = await createBoardUseCase.execute({
		id,
		name,
		highlightColor,
		organizationId,
		memberId,
	})

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(201).send(value)
	)
}
