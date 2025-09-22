import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeMoveTaskUseCase } from '../factories/make-move-task-use-case'

export async function moveTaskController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const moveTaskBodySchema = z.object({
		taskId: z.string().nonempty('Id da tarefa é obrigatório'),
		newColumnId: z.string().nonempty('Id da nova coluna é obrigatório'),
		beforeTaskId: z.string().nullable().default(null),
		afterTaskId: z.string().nullable().default(null),
	})

	const validation = validateWithSchema(moveTaskBodySchema, request.body)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { taskId, newColumnId, beforeTaskId, afterTaskId } = validation.value

	const result = await makeMoveTaskUseCase().execute({
		taskId,
		newColumnId,
		beforeTaskId,
		afterTaskId,
	})

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		() => reply.status(200).send()
	)
}
