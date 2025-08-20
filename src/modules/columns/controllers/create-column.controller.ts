import crypto from 'node:crypto'
import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeCreateColumnUseCase } from '../factories/make-create-column-use-case'

export async function createColumnController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const createColumnBodySchema = z.object({
		title: z.string().nonempty('Título da coluna é obrigatório'),
		position: z.number().int().positive('Posição da coluna é obrigatório'),
		boardId: z.string().nonempty('Id do quadro é obrigatório'),
	})

	const validation = validateWithSchema(createColumnBodySchema, request.body)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { title, position, boardId } = validation.value

	const id = crypto.randomUUID()

	const createColumnUseCase = makeCreateColumnUseCase()

	const result = await createColumnUseCase.execute({
		id,
		title,
		position,
		boardId,
	})

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(201).send(value)
	)
}
