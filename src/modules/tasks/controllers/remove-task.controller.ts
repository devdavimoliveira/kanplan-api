import type { FastifyReply, FastifyRequest } from 'fastify'
import type z from 'zod'
import { handleEither } from '@/shared/errors/either'
import { makeRemoveTaskUseCase } from '../factories/make-remove-task-use-case'
import type { removeTaskSchema } from '../schemas/remove-task.schema'

export async function removeTaskController(
	request: FastifyRequest<{
		Params: z.infer<typeof removeTaskSchema.params>
	}>,
	reply: FastifyReply
) {
	const { taskId } = request.params
	const user = request.session!.user

	const removeTaskUseCase = makeRemoveTaskUseCase()

	const result = await removeTaskUseCase.execute({ taskId }, user)

	handleEither(
		result,
		error => reply.status(error.statusCode).send(error),
		() => reply.status(204).send()
	)
}
