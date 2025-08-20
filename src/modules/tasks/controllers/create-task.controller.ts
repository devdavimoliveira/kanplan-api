import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeCreateTaskUseCase } from '../factories/make-create-task-use-case'

export async function createTaskController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const createTaskBodySchema = z.object({
		description: z.string().nonempty('Descrição da tarefa é obrigatório'),
		position: z.number().int().positive('Posição da tarefa é obrigatório'),
		columnId: z.string().nonempty('Id da coluna é obrigatório'),
	})

	const validation = validateWithSchema(createTaskBodySchema, request.body)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { description, position, columnId } = validation.value

	const id = crypto.randomUUID()

	const createTaskUseCase = makeCreateTaskUseCase()

	const result = await createTaskUseCase.execute({
		id,
		description,
		position,
		columnId,
	})

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		value => reply.status(201).send(value)
	)
}
