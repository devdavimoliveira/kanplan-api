import type { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { validateWithSchema } from '@/shared/utils/validate-with-schema'
import { makeRemoveTaskUseCase } from '../factories/make-remove-task-use-case'

export async function removeTaskController(
	request: FastifyRequest,
	reply: FastifyReply
) {
	const removeTaskParamsSchema = z.object({
		taskId: z.string().nonempty('Id da tarefa é obrigatório'),
	})

	const validation = validateWithSchema(removeTaskParamsSchema, request.params)

	if (validation.isLeft()) {
		return reply
			.status(validation.value.statusCode)
			.send(validation.value.getErrors())
	}

	const { taskId } = validation.value

	const removeTaskUseCase = makeRemoveTaskUseCase()

	const result = await removeTaskUseCase.execute({ taskId })

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		() => reply.status(204).send()
	)
}
